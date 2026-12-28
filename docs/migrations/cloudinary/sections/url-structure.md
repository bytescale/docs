> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="url-structure"></a>

## URL structure

A Cloudinary URL puts its transformations in the path, before the file's public ID: parameters are separated by commas, and groups of parameters (components) are separated by slashes. A Bytescale URL puts the file in the path, after the name of the API that will process it, and puts the parameters in the querystring.

Cloudinary URL

```
https://res.cloudinary.com/demo/image/upload/c_fill,h_300,w_400/f_webp/sample.jpg
```

Bytescale URL

```
https://upcdn.io/W142hJk/image/launch.jpg?w=400&h=300&fit=crop&crop=center&f=webp
```

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `res.cloudinary.com/<cloud_name>` | `upcdn.io/W142hJk` | Cloudinary identifies your product environment by its cloud name. Bytescale identifies your account by its account ID. |
| `/image/upload/`<br>`/video/upload/`<br>`/raw/upload/` | `/image/`<br>`/video/`<br>`/audio/`<br>`/archive/`<br>`/antivirus/`<br>`/raw/` | The API name in the path chooses what processes the file. Cloudinary's `video` asset type covers audio as well, while Bytescale has a separate `/audio/` API. Use `/raw/` for the original file, of any type. |
| `<public_id>.<extension>` | `/launch.jpg` | Cloudinary addresses a file by its public ID, and the extension after it chooses the output format. Bytescale addresses a file by its file path, whose extension is part of the name. The output format is the `f` parameter. |
| `/image/fetch/<transformations>/https://example.com/launch.jpg` | `/launch.jpg` | Cloudinary's `fetch` delivery type takes the source file's URL at the end of the path. Bytescale takes a file path here too, for files in folders that you have connected to an external HTTP origin. |
| `c_fill,h_300,w_400` | `w=400&h=300&fit=crop&crop=center` | Each `name_value` parameter becomes a `name=value` querystring parameter. Values that Cloudinary joins with colons, such as `l_text:Arial_40_bold:Hello`, each get a parameter of their own. |
| `,`<br>`/` | `&` | Cloudinary separates parameters with commas and components with slashes. Bytescale separates all parameters with `&`. See Order of transformations for how the order differs. |
| `v<version>` | `v=<int>` | Cloudinary's version component makes the CDN fetch a file again after it is overwritten. On Bytescale, changing the value of `v` does the same: the file is processed again instead of being served from the cache. |
| `fl_attachment` | `download=true` | Makes the browser download the file instead of displaying it. |
| `fl_attachment:<name>` | `download-name=<name>` | Makes the browser download the file, and sets the name it is saved with. Leave out the extension: both services add the one for the file's format. To include a dot in the name, Cloudinary needs `%252E`. On Bytescale, write `.`. |
| `/s--<signature>--/`<br>`/image/private/`<br>`/image/authenticated/` |  | Bytescale uses [Secure URLs](https://www.bytescale.com/docs/secure-urls.md) to support sharing signed or encrypted URLs to private files. |

For relative image resizing, multiply the Cloudinary fraction by 100 and add a `pc` suffix: `w_0.5` becomes `w=50pc`. Use a bare number or a `px` suffix for pixels.

Cloudinary accepts color names, and hex codes of three to eight digits with an `rgb:` prefix, so `b_white` and `b_rgb:fff` both become `ffffff`. Bytescale color parameters take six or eight hex digits (`RRGGBB` or `RRGGBBAA`). Leave the `#` out, or encode it as `%23`.

A Cloudinary URL uses `/image/upload/` by default when no asset type and delivery type are specified. For example, `/demo/w_300/sample.jpg` is equivalent to `/demo/image/upload/w_300/sample.jpg`.

The file path in a Bytescale URL is the path of a file in your Bytescale account. That can be a file you have uploaded to Bytescale, or a file in storage you have connected to it, such as an S3 bucket or the website your files are served from today. See [Storage Options](https://www.bytescale.com/docs/storage/sources.md).
