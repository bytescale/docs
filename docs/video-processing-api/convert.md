> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/video-processing-api/convert

# Convert video to MP4

Turn a video from a phone, a camera or an editor into one that plays in every browser.

…/video/site/launch.mov?f=mp4-h264

Original

Result

<a id="format"></a>

## Pick a format

**`f=mp4-h264`**

Plays in every browser, and is the quickest to make. Choose this if you’re unsure.

**`f=hls-h264`**

Several versions for different connections. See [Convert to HLS](https://www.bytescale.com/docs/video-processing-api/stream.md).

**`f=webm-vp9`**

An open format that current browsers play. It takes longer to make.

**`f=mp4-h265`**

Only for apps and browsers that you know can play H.265.

<a id="smaller"></a>

## Make it smaller

Videos from phones and cameras are often larger than any page needs. A lower height saves the most.

**`f=mp4-h264&h=720`**

720 pixels high, as wide as it needs to be.

**`f=mp4-h264&h=720&q=50`**

A lower quality too. It goes from 11 to 100, and is 80 by default.

**`f=mp4-h264&h=720&fps=24`**

Fewer frames a second.

<a id="poster"></a>

## Add a picture to show first

The Image Processing API takes a frame from the same video. `t` is the time in seconds.

```html
<video controls poster="https://upcdn.io/abc1234/image/site/launch.mov?input=video&t=12&f=webp" …>
```

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/video.mp4`. That gives you the finished file:

```html
<video
  controls
  src="https://upcdn.io/abc1234/video/site/launch.mov!f=mp4-h264&a=/video.mp4"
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

- [f](https://www.bytescale.com/docs/video-processing-api/reference.md#f)
- [h](https://www.bytescale.com/docs/video-processing-api/reference.md#h)
- [w](https://www.bytescale.com/docs/video-processing-api/reference.md#w)
- [q](https://www.bytescale.com/docs/video-processing-api/reference.md#q)
- [fps](https://www.bytescale.com/docs/video-processing-api/reference.md#fps)
- [br](https://www.bytescale.com/docs/video-processing-api/reference.md#br)
