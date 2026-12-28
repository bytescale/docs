> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="url-structure"></a>

## URL structure

An Uploadcare URL starts with the file's UUID and lists its operations in the path, separated by `/-/`. A Bytescale URL puts the file in the path, after the name of the API that will process it, and puts the parameters in the querystring.

Uploadcare URL

```
https://examples.ucarecd.net/22240276-2f06-41f8-9411-755c8ce926ed/-/scale_crop/400x300/center/-/format/webp/
```

Bytescale URL

```
https://upcdn.io/W142hJk/image/launch.jpg?w=400&h=300&fit=crop&crop=center&f=webp
```

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `:subdomain.ucarecd.net`<br>`ucarecdn.com` | `upcdn.io/W142hJk` | Uploadcare identifies your project by its subdomain. Bytescale identifies your account by the account ID at the start of the path. |
| `:uuid` | `/launch.jpg` | Uploadcare addresses a file by its UUID. Bytescale addresses it by its file path. |
| `<public_key>.ucr.io/.../https://example.com/launch.jpg` | `/launch.jpg` | Uploadcare's Proxy takes the source file's URL at the end of the path. Bytescale takes a file path here too, for files in folders that you have connected to an external HTTP origin. |
| `-/resize/`<br>`/video/`<br>`/archive/` | `/image/`<br>`/video/`<br>`/audio/`<br>`/archive/`<br>`/antivirus/` | The API name in the path chooses what processes the file. Uploadcare's `/-/` operations are image operations, so they map to `/image/`. Use `/raw/` for the original file. |
| `-/operation/params/` | `param=value` | Each operation becomes one or more querystring parameters. Positional values, such as the size and alignment in `-/crop/640x480/center/`, each get a parameter of their own. |
| `/-/` | `&` | Uploadcare separates operations with `/-/`. Bytescale separates parameters with `&`. See Order of transformations for how the order differs. |
| `/launch.jpg` |  | The optional file name at the end of an Uploadcare URL only sets the name the file is saved as. Leave it out: Bytescale uses the name in the file path. To name a download, see `-/inline/no/<name>`. |
| `-/inline/no/` | `download=true` | Makes the browser download the file instead of displaying it. Drop `-/inline/yes/`: displaying the file is the default. |
| `-/inline/no/<name>` | `download-name=<name>` | Makes the browser download the file, and sets the name it is saved with. Bytescale adds the extension of the file's format when the name does not have it. Uploadcare uses the name as it is. |
| `?token=exp=<timestamp>~acl=<acl>~hmac=<digest>` |  | Bytescale uses [Secure URLs](https://www.bytescale.com/docs/secure-urls.md) to support sharing signed or encrypted URLs to private files. |

Uploadcare accepts many sizes and positions as percentages, written `50p` or `50%25`. Bytescale writes percentages with a `pc` suffix, such as `50pc`, on the parameters that accept them. Elsewhere, work out the pixel value from the size of the image.

Uploadcare accepts three-digit hex colors such as `9f9`, which become `99ff99`. Bytescale color parameters take six or eight hex digits (`RRGGBB` or `RRGGBBAA`). Leave the `#` out, or encode it as `%23`.

The file path in a Bytescale URL is the path of a file in your Bytescale account. That can be a file you have uploaded to Bytescale, or a file in storage you have connected to it, such as an S3 bucket or the website your files are served from today. See [Storage Options](https://www.bytescale.com/docs/storage/sources.md).
