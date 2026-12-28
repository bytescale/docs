> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="archives"></a>

## File archives

<a id="no-equivalent-archives"></a>

Filestack's `zip` task takes a list of sources where the file would normally go. A Bytescale `/archive/` URL names one file in its path and adds the others with `file` parameters.

Archive URLs are limited to 1000 characters, and the archive must be built within 55 seconds. For longer lists of files, send the same parameters in a POST request to the Bytescale API instead.

For every parameter and its accepted values, see the [Archive Processing API](https://www.bytescale.com/docs/archive-processing-api.md).

<a id="archives-creating"></a>

### Creating a ZIP

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `zip/<source>` | `/archive/`<br>`m=archive&out=zip` | Returns a ZIP that contains the file named in the URL. |
| `zip/content=filename:"archive.zip"` | `archive-name=archive.zip` | Names the ZIP download, including the extension. |
| `zip/[<source1>,<source2>]` | `file=<path>` | The first file goes in the URL's path. Add one `file` parameter for each further file, set to its file path in your Bytescale account. |

Example

Zip three files

Filestack `https://cdn.filestackcontent.com/APIKEY/zip/[HANDLE1,HANDLE2,HANDLE3]`

Bytescale `https://upcdn.io/W142hJk/archive/example.jpg?m=archive&out=zip&file=/example.pdf&file=/example.txt`
