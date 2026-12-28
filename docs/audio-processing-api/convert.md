> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/audio-processing-api/convert

# Convert audio to MP3

Turn recordings, and the sound of videos, into files that play everywhere.

…/audio/site/example.wav?f=mp3

Original

Result

<a id="format"></a>

## Pick a format

**`f=mp3`**

Plays on everything. Choose this if you’re unsure, or if people download the file.

**`f=aac`**

Also plays in every browser, and sounds better than MP3 at small sizes.

**`f=hls-aac`**

Several versions for different connections. See [Convert to HLS](https://www.bytescale.com/docs/audio-processing-api/stream.md).

**`f=wav-riff&bit-depth=24`**

Large files with nothing lost, for editing.

<a id="from-video"></a>

## Take the sound from a video

Use a video’s file path. Only its sound is converted.

```
https://upcdn.io/abc1234/audio/site/launch.mov?f=mp3
```

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/audio.mp3`. That gives you the finished file:

```html
<audio
  controls
  src="https://upcdn.io/abc1234/audio/site/example.wav!f=mp3&a=/audio.mp3"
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
- [bit-depth](https://www.bytescale.com/docs/audio-processing-api/reference.md#bit-depth)
