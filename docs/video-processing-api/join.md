> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/video-processing-api/join

# Join videos together

Add an outro, or play several clips as one video.

…/video/site/launch.mov?f=mp4-h264&append=/outro.mp4

Original

Result

<a id="add"></a>

## Add another video

`append` takes the file path of a video in the same account. It plays after the one in the URL.

- `append=/outro.mp4`  
  The video, then the outro
- `append=/part-2.mp4&append=/outro.mp4`  
  Three in a row, in the order you list them

For an intro, start with its URL and append the main video to it.

<a id="shorten"></a>

## Shorten or repeat a part

Settings before an `append` change the first video. Settings after it change the one you added.

**`te=40&append=/outro.mp4&te=5`**

The first 40 seconds, then 5 seconds of the outro.

**`rp=2&append=/outro.mp4`**

The video twice, then the outro.

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/video.mp4`. That gives you the finished file:

```html
<video
  controls
  src="https://upcdn.io/abc1234/video/site/launch.mov!f=mp4-h264&append=/outro.mp4&a=/video.mp4"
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

- [append](https://www.bytescale.com/docs/video-processing-api/reference.md#append)
- [rp](https://www.bytescale.com/docs/video-processing-api/reference.md#rp)
- [ts](https://www.bytescale.com/docs/video-processing-api/reference.md#ts)
- [te](https://www.bytescale.com/docs/video-processing-api/reference.md#te)
