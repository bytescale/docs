> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/storage/sources/uploadcare

# Uploadcare Support

Serve, transform and copy the files in your Uploadcare project through Bytescale, without changing anything in Uploadcare.

<a id="benefits"></a>

## Benefits

Serve your Uploadcare files through Bytescale URLs from the first day.

Transform and optimize them with Bytescale's processing APIs.

Copy them into Bytescale, with a check that every file was copied.

The folder only reads. Bytescale never uploads to, changes or deletes anything in your Uploadcare account, and deleting the folder removes only its settings in Bytescale.

<a id="file-paths"></a>

## File paths

A file's path in the folder is its Uploadcare UUID: `/uploadcare/9f7a2c1e-4b3d-4e5f-8a6b-1c2d3e4f5a6b`. Anything after the UUID, such as a file name, is ignored, as it is in Uploadcare's own URLs. Uploadcare has no folders, so every file is directly inside the folder.

Each read fetches the stored original from your project's CDN domain, and Bytescale applies any transformation itself.

<a id="limitations"></a>

## Limitations

- Uploading, changing and deleting files are not supported: the folder only reads.
- The folder reads from your project's own CDN domain, such as `https://<subdomain>.ucarecd.net/` or a domain of your own. The shared `ucarecdn.com` domain is not accepted, as it serves every project's files.
- Files are read without a signature, so a project that requires signed URLs is not supported.
- The folder cannot contain folders with settings of their own.

<a id="get-started"></a>

## Instructions

<a id="api-keys"></a>

### Step 1: Get your project's keys and CDN domain

1. Sign in to the [Uploadcare dashboard »](https://app.uploadcare.com) and open your project.
2. Open **API keys**. Copy the **public key**, and add a **secret key** for Bytescale.
3. Open the project's **delivery** settings, and copy its CDN domain, such as `<subdomain>.ucarecd.net`.

Bytescale uses the keys to list your files, and never to change them. Uploadcare's secret keys cannot be limited to reading, so add a separate secret key for Bytescale, and revoke it once your migration is complete.

<a id="configuration"></a>

### Step 2: Create the folder

1. Create a folder in the [Bytescale Dashboard](https://www.bytescale.com/dashboard), such as `/uploadcare`.
2. Edit the folder's settings, and click on "Storage Settings".
3. Change "Storage Type" to "Uploadcare".
4. Follow the instructions on the form that appears, and click on "Save Changes".

Enter the CDN base URL with `https://` and a trailing `/`, such as `https://<subdomain>.ucarecd.net/`.

<a id="final-step"></a>

### Step 3: Access a file through a Bytescale URL

The following URL:

`https://upcdn.io/<account_id>/image/uploadcare/<uuid>?w=800`

returns the image Uploadcare has at:

`https://<subdomain>.ucarecd.net/<uuid>/`

resized by Bytescale.

<a id="fallback"></a>

## Serve your URLs from a folder of your own

To move off Uploadcare, point your URLs at a folder on Bytescale's built-in storage or a bucket of your own, such as `/assets`, and set its fallback folder to `/uploadcare`. The folder serves each file it has, and reads any other file from Uploadcare, so your URLs keep working while your files are copied. See [Fallback Folders](https://www.bytescale.com/docs/storage/fallback-folders.md).

<a id="copying"></a>

## Copy the files into Bytescale

Copy every file in the folder with the [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) operation. The copy only reads from Uploadcare: nothing in your Uploadcare account is moved, changed or deleted.

```bash
curl "https://api.bytescale.com/v2/accounts/<account_id>/folders/copy" \
  -H "Authorization: Bearer <api_key>" \
  -H "Content-Type: application/json" \
  -d '{"source":"/uploadcare","destination":"/assets","recursive":true,"copyFiles":true,"copyOverriddenStorage":true,"copyVirtualFolders":false,"onConflict":"Skip"}'
```

- A copy from this folder must be recursive, copy files, include overridden storage, and leave out folder settings, as above. Bytescale refuses any other copy from it, so that a copy cannot leave files out.
- `onConflict: "Skip"` leaves each file already at the destination as it is, so you can run the copy again at any time.
- When the copy has finished, Bytescale lists your Uploadcare files again and checks that each one is in the destination. If any file was not copied, the job fails and its summary reports how many files were checked and how many were missing. Follow the job with [GetJob](https://www.bytescale.com/docs/job-api/GetJob.md).

<a id="migrating"></a>

## Migrating from Uploadcare

For the whole move, from translating your URLs to closing your Uploadcare account, see [Migrate from Uploadcare](https://www.bytescale.com/docs/migrations/uploadcare.md).
