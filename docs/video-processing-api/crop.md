> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/video-processing-api/crop

# Crop video for phones

Turn a wide video into a tall one that fills a phone’s screen, or a square one for a feed.

…/video/site/launch.mov?f=mp4-h264&w=720&h=1280&fit=crop

Original

Result

<a id="shape"></a>

## Choose a shape

- `w=720&h=1280&fit=crop`  
  Tall, for stories and reels
- `w=1080&h=1080&fit=crop`  
  Square, for feeds
- `w=1280&h=720&fit=crop`  
  Wide, for players and TVs

<a id="what-to-keep"></a>

## Choose what to keep

The middle stays in view, unless you add `crop`. It’s the same part for the whole video.

- `crop=left`  
  The left side
- `crop=center`  
  The middle
- `crop=right`  
  The right side

<a id="whole-picture"></a>

## Or keep the whole picture

**`w=720&h=1280&fit=max`**

Fits inside that size, and nothing is cut off.

**`h=720&hp=1280`**

720 high for wide videos and 1280 for tall ones, when you don’t know which you’ll get.

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/video.mp4`. That gives you the finished file:

```html
<video
  controls
  src="https://upcdn.io/abc1234/video/site/launch.mov!f=mp4-h264&w=720&h=1280&fit=crop&a=/video.mp4"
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

- [w](https://www.bytescale.com/docs/video-processing-api/reference.md#w)
- [h](https://www.bytescale.com/docs/video-processing-api/reference.md#h)
- [fit](https://www.bytescale.com/docs/video-processing-api/reference.md#fit)
- [crop](https://www.bytescale.com/docs/video-processing-api/reference.md#crop)
- [wp](https://www.bytescale.com/docs/video-processing-api/reference.md#wp)
- [hp](https://www.bytescale.com/docs/video-processing-api/reference.md#hp)
