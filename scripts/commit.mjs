// Commits the synced docs to this repository through the GitHub API.
//
// The API signs the commits it creates. This repository only accepts signed commits, so 'git commit' and 'git push'
// from a workflow are rejected.
//
// Usage: node scripts/commit.mjs [--dry-run]      (requires Node.js 20+, no dependencies)
// Environment: GITHUB_TOKEN, GITHUB_REPOSITORY ('owner/name') and GITHUB_REF_NAME (the branch), as set by GitHub Actions.

import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";

const isDryRun = process.argv.includes("--dry-run");
const message = "Sync docs from bytescale.com";

// Keeps each API request small. A large first sync becomes several commits; a normal sync is one.
const maxBytesPerCommit = 750 * 1024;

const git = (...args) =>
  execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
  });

const stagedChanges = () => {
  git("add", "-A");
  const fields = git(
    "diff",
    "--cached",
    "--name-status",
    "--no-renames",
    "-z"
  ).split("\0");
  return fields
    .slice(0, fields.length - 1)
    .flatMap((x, i) =>
      i % 2 === 0 ? [{ path: fields[i + 1], status: x }] : []
    );
};

// Splits the files into consecutive groups, each within the size limit (a file over the limit gets its own group).
const toBatches = (files) =>
  files.reduce((batches, file) => {
    const last = batches[batches.length - 1];
    const lastBytes =
      last === undefined ? 0 : last.reduce((sum, x) => sum + x.bytes, 0);
    return last !== undefined && lastBytes + file.bytes <= maxBytesPerCommit
      ? [...batches.slice(0, -1), [...last, file]]
      : [...batches, [file]];
  }, []);

const createCommit = async ({
  additions,
  branch,
  deletions,
  headline,
  parent,
  repository,
  token,
}) => {
  const response = await fetch("https://api.github.com/graphql", {
    body: JSON.stringify({
      query:
        "mutation ($input: CreateCommitOnBranchInput!) { createCommitOnBranch(input: $input) { commit { oid } } }",
      variables: {
        input: {
          branch: { branchName: branch, repositoryNameWithOwner: repository },
          expectedHeadOid: parent,
          fileChanges: { additions, deletions },
          message: { headline },
        },
      },
    }),
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    method: "POST",
  });
  const result = await response.json();
  const oid = result.data?.createCommitOnBranch?.commit?.oid;
  if (!response.ok || oid === undefined) {
    throw new Error(
      `GitHub did not create the commit (HTTP ${
        response.status
      }): ${JSON.stringify(result.errors ?? result)}`
    );
  }
  return oid;
};

const changes = stagedChanges();
if (changes.length === 0) {
  console.log("The docs have not changed.");
  process.exit(0);
}

const deletions = changes
  .filter((x) => x.status === "D")
  .map((x) => ({ path: x.path }));
const files = await Promise.all(
  changes
    .filter((x) => x.status !== "D")
    .map(async ({ path }) => {
      const data = await readFile(path);
      return { bytes: data.length, contents: data.toString("base64"), path };
    })
);
const batches = files.length === 0 ? [[]] : toBatches(files);
console.log(
  `${files.length} file(s) to write and ${deletions.length} to delete, in ${batches.length} commit(s).`
);
if (isDryRun) {
  process.exit(0);
}

const { GITHUB_REF_NAME, GITHUB_REPOSITORY, GITHUB_TOKEN } = process.env;
if (
  GITHUB_REF_NAME === undefined ||
  GITHUB_REPOSITORY === undefined ||
  GITHUB_TOKEN === undefined
) {
  throw new Error(
    "GITHUB_TOKEN, GITHUB_REPOSITORY and GITHUB_REF_NAME are required."
  );
}

// Each commit names its parent, so a commit made by anyone else in the meantime fails this run instead of being lost.
const head = await batches.reduce(
  async (parent, batch, i) =>
    await createCommit({
      additions: batch.map(({ contents, path }) => ({ contents, path })),
      branch: GITHUB_REF_NAME,
      deletions: i === 0 ? deletions : [],
      headline:
        batches.length === 1
          ? message
          : `${message} (${i + 1}/${batches.length})`,
      parent: await parent,
      repository: GITHUB_REPOSITORY,
      token: GITHUB_TOKEN,
    }),
  Promise.resolve(git("rev-parse", "HEAD").trim())
);
console.log(`Committed: ${head}`);
