> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="archives"></a>

## File archives

<a id="no-equivalent-archives"></a>

Uploadcare archives a file group: you create the group first, through its Upload API or uploader, then request the group as a ZIP or TAR. Bytescale currently has no groups. An `/archive/` URL names one file in its path and adds the others with `file` parameters.

Archive URLs are limited to 1000 characters, and the archive must be built within 55 seconds. For longer lists of files, send the same parameters in a POST request to the Bytescale API instead.

For every parameter and its accepted values, see the [Archive Processing API](https://www.bytescale.com/docs/archive-processing-api.md).

<a id="archives-creating"></a>

### Creating an archive

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `:group_uuid/archive/zip/` | `/archive/`<br>`m=archive&out=zip` | Returns a ZIP of the files. |
| `:group_uuid/archive/tar/` | `m=archive&out=tar` | Returns a TAR of the files. `out=tar.gz` compresses it. |
| `:group_uuid/archive/zip/<filename>` | `archive-name=<name>` | Names the archive download, including the extension. |
| `:group_uuid` | `file=<path>` | The list of files. The first file goes in the URL's path. Add one `file` parameter for each further file, set to its file path in your Bytescale account. As on Uploadcare, the archive holds the original files, not transformed versions. |

Example

Download three files as a ZIP

Uploadcare `https://YOUR_SUBDOMAIN.ucarecd.net/GROUP_UUID~3/archive/zip/`

Bytescale `https://upcdn.io/W142hJk/archive/example.jpg?m=archive&out=zip&file=/example.pdf&file=/example.txt`
