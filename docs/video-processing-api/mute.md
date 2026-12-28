> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/video-processing-api/mute

# Remove the sound from a video

Get a silent copy for a background or a preview, or fix sound that’s too quiet instead.

…/video/site/launch.mov?f=mp4-h264&mute=true

Original

Result

<a id="background"></a>

## Use it as a background

The sound is taken out of the file, so nobody downloads audio they won’t hear. Browsers also need `muted` before they’ll start a video by themselves:

```html
<video autoplay loop muted playsinline src="…"></video>
```

<a id="quiet"></a>

## Or fix the volume

**`f=mp4-h264&an=true`**

Brings the whole video to one even volume.

**`f=mp4-h264&an=true&ant=-16`**

The same, but louder. The default is −23.

<a id="only-sound"></a>

## Or keep only the sound

Replace “video” with “audio” in the URL, and the [Audio Processing API](https://www.bytescale.com/docs/audio-processing-api.md) gives you the sound as an MP3:

```
https://upcdn.io/abc1234/audio/site/launch.mov?f=mp3
```

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/video.mp4`. That gives you the finished file:

```html
<video
  controls
  src="https://upcdn.io/abc1234/video/site/launch.mov!f=mp4-h264&mute=true&a=/video.mp4"
></video>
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

- [mute](https://www.bytescale.com/docs/video-processing-api/reference.md#mute)
- [an](https://www.bytescale.com/docs/video-processing-api/reference.md#an)
- [ant](https://www.bytescale.com/docs/video-processing-api/reference.md#ant)
- [abr](https://www.bytescale.com/docs/video-processing-api/reference.md#abr)
