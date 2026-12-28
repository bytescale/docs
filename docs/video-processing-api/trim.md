> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/video-processing-api/trim

# Cut a clip from a video

Keep the part you need and leave the rest behind. The original stays as it is.

…/video/site/launch.mov?f=mp4-h264&ts=12&te=40

Original

Result

<a id="start-and-end"></a>

## Set the start and the end

Both are in seconds, counted from the start of the original. Use one of them, or both.

- `ts=12`  
  Everything after 12 seconds
- `te=40`  
  Everything before 40 seconds
- `ts=12&te=40`  
  The 28 seconds in between

<a id="exact-frame"></a>

## Cut on an exact frame

The digits after the point count frames, not parts of a second. `ts=12.05` starts five frames after 12 seconds.

<a id="past-the-end"></a>

## If the video is shorter

An end past the last frame does no harm: the clip stops where the video does. A start past the last frame is an error.

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/video.mp4`. That gives you the finished file:

```html
<video
  controls
  src="https://upcdn.io/abc1234/video/site/launch.mov!f=mp4-h264&ts=12&te=40&a=/video.mp4"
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

- [ts](https://www.bytescale.com/docs/video-processing-api/reference.md#ts)
- [te](https://www.bytescale.com/docs/video-processing-api/reference.md#te)
- [tm](https://www.bytescale.com/docs/video-processing-api/reference.md#tm)
- [rp](https://www.bytescale.com/docs/video-processing-api/reference.md#rp)
