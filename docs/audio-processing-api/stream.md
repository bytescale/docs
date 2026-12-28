> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/audio-processing-api/stream

# Convert to HLS

Make several versions in one go. The player switches between them, so it keeps playing on a slow connection.

…/audio/site/example.wav?f=hls-aac&br=64&br=128

Original

Result

<a id="versions"></a>

## Choose your versions

Each `br` adds a version with that bitrate, in kilobits per second:

- `br=64`  
  About half a megabyte a minute
- `br=128`  
  About a megabyte a minute

<a id="or-mp3"></a>

## When a single file is enough

For short recordings, an [MP3](https://www.bytescale.com/docs/audio-processing-api/convert.md) is simpler. It needs no player library, because browsers play it themselves.

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/audio.m3u8`. That gives you the finished file:

```
import Hls from "hls.js";

const player = document.querySelector("audio");
const stream = new Hls();

stream.loadSource("https://upcdn.io/abc1234/audio/site/example.wav!f=hls-aac&br=64&br=128&a=/audio.m3u8");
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

Every value and default is in the audio API reference:

- [f](https://www.bytescale.com/docs/audio-processing-api/reference.md#f)
- [br](https://www.bytescale.com/docs/audio-processing-api/reference.md#br)
- [sr](https://www.bytescale.com/docs/audio-processing-api/reference.md#sr)
