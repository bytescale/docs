> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/audio-processing-api/normalize

# Even out the volume

Bring quiet recordings up and loud ones down, so nobody has to reach for the volume.

…/audio/site/example.wav?f=aac&n=true

Original

Result

<a id="how-loud"></a>

## Choose how loud

`nt` is the loudness to aim for, in LKFS. The closer to 0, the louder. Use the same number for every file, and they’ll all sound equally loud.

**`n=true`**

The default of −23, which is the level for European TV and radio.

**`n=true&nt=-16`**

Louder, and a common choice for podcasts.

<a id="peaks"></a>

## Keep loud moments clean

**`n=true&np=-1`**

Holds back sudden peaks, so that they don’t distort.

**`n=true&ng=-50`**

Leaves very quiet parts alone, so background noise isn’t made louder.

<a id="video"></a>

## Do the same for video

The Video Processing API does this with `an=true`. See [how to fix a video’s volume](https://www.bytescale.com/docs/video-processing-api/mute.md#quiet).

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/audio.aac`. That gives you the finished file:

```html
<audio
  controls
  src="https://upcdn.io/abc1234/audio/site/example.wav!f=aac&n=true&a=/audio.aac"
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

- [n](https://www.bytescale.com/docs/audio-processing-api/reference.md#n)
- [nt](https://www.bytescale.com/docs/audio-processing-api/reference.md#nt)
- [np](https://www.bytescale.com/docs/audio-processing-api/reference.md#np)
- [ng](https://www.bytescale.com/docs/audio-processing-api/reference.md#ng)
