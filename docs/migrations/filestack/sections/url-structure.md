> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="url-structure"></a>

## URL structure

A Filestack URL puts its tasks in the path, before the file. A Bytescale URL puts the file in the path, after the name of the API that will process it, and puts the parameters in the querystring.

Filestack URL

```
https://cdn.filestackcontent.com/resize=width:400,height:300,fit:crop/output=format:webp/pdn7PhZdT02GoYZCVYeF
```

Bytescale URL

```
https://upcdn.io/W142hJk/image/launch.jpg?w=400&h=300&fit=crop&crop=center&f=webp
```

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `cdn.filestackcontent.com` | `upcdn.io` | The CDN hostname. |
| `APIKEY` | `W142hJk` | Filestack needs the API key in the path only for storage aliases and external URLs. A Bytescale URL always starts with your account ID. |
| `HANDLE`<br>`src://ALIAS/path`<br>`https://example.com/launch.jpg` | `/launch.jpg` | Filestack takes a handle, a storage alias or an external URL as the last part of the path. Bytescale takes a file path in all three cases. |
| `resize`<br>`video_convert`<br>`zip` | `/image/`<br>`/video/`<br>`/audio/`<br>`/archive/`<br>`/antivirus/` | Filestack chooses the kind of processing from the task name. Bytescale chooses it from the API name in the path. Use `/raw/` for the original file. |
| `task=option:value,option:value` | `param=value&param=value` | Each Filestack task becomes one or more querystring parameters. An array, such as `crop=dim:[x,y,w,h]`, becomes one parameter per value. |
| `task/task` | `param&param` | Filestack chains tasks with `/`. Bytescale adds parameters with `&`. See Order of transformations for how the order differs. |
| `cache=false` | `cache=false` | Skips the cache on every request. For testing only, on both. |
| `cache=expiry:<seconds>` | `cache_ttl=<seconds>` | How long the CDN keeps the result. `cache=expiry:max` is `cache_ttl=31536000`. |
| `content=type:attachment` | `download=true` | Makes the browser download the file instead of displaying it. `content=type:inline` is the default on both, so drop it. |
| `content=type:attachment,filename:"<name>"` | `download-name=<name>` | Makes the browser download the file, and sets the name it is saved with. Bytescale adds the extension of the file's format when the name does not have it. Filestack uses the name as it is. |
| `security=policy:<policy>,signature:<signature>` |  | Bytescale uses [Secure URLs](https://www.bytescale.com/docs/secure-urls.md) to support sharing signed or encrypted URLs to private files. |

Filestack wraps values that contain URL characters in double quotes. Bytescale values are URL-encoded, like any other querystring value.

Filestack accepts color names and short hex codes, so `white` becomes `ffffff`. Bytescale color parameters take six or eight hex digits (`RRGGBB` or `RRGGBBAA`). Leave the `#` out, or encode it as `%23`.

The file path in a Bytescale URL is the path of a file in your Bytescale account. That can be a file you have uploaded to Bytescale, or a file in storage you have connected to it, such as an S3 bucket or the website your files are served from today. See [Storage Options](https://www.bytescale.com/docs/storage/sources.md).
