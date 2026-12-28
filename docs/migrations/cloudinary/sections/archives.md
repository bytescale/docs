> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="archives"></a>

## File archives

Cloudinary offers signed archive download URLs that expire after one hour. On Bytescale an archive is a URL like any other: an `/archive/` URL names one file in its path and adds the others with `file` parameters.

Archive URLs are limited to 1000 characters, and the archive must be built within 55 seconds. For longer lists of files, send the same parameters in a POST request to the Bytescale API instead.

For every parameter and its accepted values, see the [Archive Processing API](https://www.bytescale.com/docs/archive-processing-api.md).

<a id="archives-creating"></a>

### Creating an archive

The left column lists parameters of the signed Cloudinary archive URL. Replace the placeholders with the values in your generated link.

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `mode=download` | `/archive/`<br>`m=archive` | Builds the archive and returns it, without storing it. |
| `target_format=zip` | `out=zip` | Returns a ZIP of the files. It is the default on Cloudinary. Always set `out` on Bytescale. |
| `target_format=tgz` | `out=tar.gz` | Returns a compressed TAR of the files. `out=tar` leaves it uncompressed. |
| `public_ids=<id>,<id>` | `file=<path>` | The list of files. The first file goes in the URL's path. Add one `file` parameter for each further file, set to its file path in your Bytescale account. The archive holds the original files. |
| `flatten_folders=true`<br>`use_original_filename=true` | `dest=<path>`<br>`file-dest=<path>` | Where each file is saved inside the archive. On Bytescale you choose the path of every file: `dest` for the file in the URL's path, and one `file-dest` after each `file`. Without them, files keep their own file paths. |

Example

Download two images as a ZIP

Cloudinary `https://api.cloudinary.com/v1_1/example-cloud/image/generate_archive?mode=download&target_format=zip&public_ids%5B%5D=example&public_ids%5B%5D=example%2Fimage&api_key=YOUR_API_KEY&timestamp=UNIX_SECONDS&signature=GENERATED_SIGNATURE`

Bytescale `https://upcdn.io/W142hJk/archive/example.jpg?m=archive&out=zip&file=/example/image.jpg`
