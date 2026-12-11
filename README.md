# Bytescale Docs

The [Bytescale documentation](https://www.bytescale.com/docs) as Markdown, for AI agents, coding assistants and documentation indexes.

This repository is a generated copy. The source of truth is the Bytescale website:

- Index of all pages: <https://www.bytescale.com/llms.txt>
- Any docs page as Markdown: add `.md` to its URL, for example <https://www.bytescale.com/docs/sdks/javascript.md>

## Contents

| Path       | Contents                                                                          |
| ---------- | --------------------------------------------------------------------------------- |
| `llms.txt` | Index of every docs page with a one-line description, and instructions for agents |
| `docs.md`  | Getting started                                                                   |
| `docs/`    | One Markdown file per docs page. Large pages are split under `sections/`          |
| `specs/`   | The OpenAPI specification and the processing API parameter schemas                |

## How it is updated

A scheduled workflow ([sync.yml](.github/workflows/sync.yml)) fetches the published docs every hour and commits any changes. Nothing here is edited by hand, so changes made in this repository are overwritten.

To report a problem with the docs, contact [Bytescale support](https://www.bytescale.com/support).
