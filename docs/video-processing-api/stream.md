> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/video-processing-api/stream

# Convert to HLS

Make several versions in one go. The player switches between them, so it keeps playing on a slow connection.

…/video/site/launch.mov?f=hls-h264&h=480&h=1080

Original

Result

<a id="versions"></a>

## Choose your versions

Each `h` adds a version with that height. You can have up to ten, in one URL:

- `h=480`  
  For phones, and slow connections
- `h=720`  
  For tablets and small windows
- `h=1080`  
  For full screen

<a id="settings-per-version"></a>

## Give each one its own settings

Settings belong to the version they’re next to, so keep them together. Here, the small version also gets a lower quality:

**`f=hls-h264&h=480&q=50&h=1080&q=80`**

Two versions, each with its own height and quality.

<a id="or-mp4"></a>

## When a single file is enough

For clips of a minute or so, an [MP4](https://www.bytescale.com/docs/video-processing-api/convert.md) is simpler. It needs no player library, because browsers play it themselves.

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/video.m3u8`. That gives you the finished file:

```
import Hls from "hls.js";

const player = document.querySelector("video");
const stream = new Hls();

stream.loadSource("https://upcdn.io/abc1234/video/site/launch.mov!f=hls-h264&h=480&h=1080&a=/video.m3u8");
stream.attachMedia(player);
```

The first request starts the conversion. Until it’s done, that URL returns a 404 with the progress, so open it once before you publish. The result is then kept, and every later visit plays it straight away.

```
{
  "status": "Running",
  "summary": { "progress": 27 }
}
```

<a id="parameters"></a>

## Parameters

Every value and default is in the video API reference:

- [f](https://www.bytescale.com/docs/video-processing-api/reference.md#f)
- [h](https://www.bytescale.com/docs/video-processing-api/reference.md#h)
- [hp](https://www.bytescale.com/docs/video-processing-api/reference.md#hp)
- [q](https://www.bytescale.com/docs/video-processing-api/reference.md#q)
- [br](https://www.bytescale.com/docs/video-processing-api/reference.md#br)
- [fps](https://www.bytescale.com/docs/video-processing-api/reference.md#fps)
