> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/audio-processing-api/compress

# Make audio smaller

Choose how much data each second takes, and get a file that downloads faster.

…/audio/site/example.wav?f=aac&br=64

Original

Result

<a id="sizes"></a>

## What an hour takes

The size only depends on the bitrate and the length. These are for one hour, next to an uncompressed recording:

- WAV, 16-bit stereo  
  691 MB
- f=aac&br=128  
  58 MB
- f=aac&br=64  
  29 MB
- f=aac&br=32  
  14 MB

<a id="bitrate"></a>

## Pick a bitrate

**`br=64`**

A good start for speech.

**`br=96`**

What you get when you don’t choose.

**`br=192`**

A good start for music.

Only certain numbers work. [See them all](https://www.bytescale.com/docs/audio-processing-api/reference.md#br).

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/audio.aac`. That gives you the finished file:

```html
<audio
  controls
  src="https://upcdn.io/abc1234/audio/site/example.wav!f=aac&br=64&a=/audio.aac"
></audio>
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
