> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs

# Get started

What would you like to do first?

![](https://assets.bytescale.com/website/237164fc950123fabc30234ebb12c08c.webp)

Resize, crop and convert

![](https://assets.bytescale.com/website/237164fc950123fabc30234ebb12c08c.webp)

Convert, trim and stream

Convert, level and stream

Drop files here

Add files from your app

<a id="what-you-can-do"></a>

## What you can do with an image

[Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

`https://upcdn.io/W142hJk/image/launch.jpg?w=1080&f=webp`

- ### [Make it smaller](https://www.bytescale.com/docs/image-processing-api/optimize.md)

  `?w=1080&f=webp`
- ### [Crop to what matters](https://www.bytescale.com/docs/image-processing-api/crop.md)

  `?w=400&h=400&crop=smart`
- ### [Resize](https://www.bytescale.com/docs/image-processing-api/resize.md)

  `?w=800`
- ### [Add a watermark](https://www.bytescale.com/docs/image-processing-api/watermark.md)

  `?image=/logo.png&layer-w=300&gravity=top-left`
- ### [Blur](https://www.bytescale.com/docs/image-processing-api/blur.md)

  `?w=800&blur=20`
- ### [Black and white](https://www.bytescale.com/docs/image-processing-api/black-and-white.md)

  `?grayscale=true`

[API reference Every image parameter, on one page](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="set-it-up"></a>

## Use your own files

1. ### Connect your files

   [Link your storage](https://www.bytescale.com/docs/processing-external-files.md), or [upload them](https://www.bytescale.com/signin)
2. ### Change the URL

   Swap “raw” for “image” and [add settings](https://www.bytescale.com/docs/processing-files.md)
3. ### Put it on your page

   Use it like any other image

<a id="what-you-can-do"></a>

## What you can do with a video

[Video Processing API](https://www.bytescale.com/docs/video-processing-api.md)

`https://upcdn.io/abc1234/video/site/launch.mov?f=mp4-h264`

- ### [Convert to MP4](https://www.bytescale.com/docs/video-processing-api/convert.md)

  `?f=mp4-h264`
- ### [Convert to HLS](https://www.bytescale.com/docs/video-processing-api/stream.md)

  `?f=hls-h264&h=480&h=1080`
- ### [Cut a clip](https://www.bytescale.com/docs/video-processing-api/trim.md)

  `?f=mp4-h264&ts=12&te=40`
- ### [Crop for phones](https://www.bytescale.com/docs/video-processing-api/crop.md)

  `?f=mp4-h264&w=720&h=1280&fit=crop`
- ### [Join two videos](https://www.bytescale.com/docs/video-processing-api/join.md)

  `?f=mp4-h264&append=/outro.mp4`
- ### [Remove the sound](https://www.bytescale.com/docs/video-processing-api/mute.md)

  `?f=mp4-h264&mute=true`

[API reference Every video parameter, on one page](https://www.bytescale.com/docs/video-processing-api/reference.md)

<a id="set-it-up"></a>

## Use your own files

1. ### Connect your files

   [Link your storage](https://www.bytescale.com/docs/processing-external-files.md), or [upload them](https://www.bytescale.com/signin)
2. ### Change the URL

   Swap “raw” for “video” and [add settings](https://www.bytescale.com/docs/processing-files.md)
3. ### Put it on your page

   Copy the [player code](https://www.bytescale.com/docs/video-processing-api/convert.md#play-it)

<a id="what-you-can-do"></a>

## What you can do with audio

[Audio Processing API](https://www.bytescale.com/docs/audio-processing-api.md)

`https://upcdn.io/abc1234/audio/site/example.wav?f=aac&n=true`

- ### [Even out the volume](https://www.bytescale.com/docs/audio-processing-api/normalize.md)

  `?f=aac&n=true`
- ### [Convert to MP3](https://www.bytescale.com/docs/audio-processing-api/convert.md)

  `?f=mp3`
- ### [Convert to HLS](https://www.bytescale.com/docs/audio-processing-api/stream.md)

  `?f=hls-aac&br=64&br=128`
- ### [Cut a clip](https://www.bytescale.com/docs/audio-processing-api/trim.md)

  `?f=mp3&ts=95&te=130`
- ### [Add an outro](https://www.bytescale.com/docs/audio-processing-api/join.md)

  `?f=mp3&append=/outro.mp3`
- ### [Make it smaller](https://www.bytescale.com/docs/audio-processing-api/compress.md)

  `?f=aac&br=64`

[API reference Every audio parameter, on one page](https://www.bytescale.com/docs/audio-processing-api/reference.md)

<a id="set-it-up"></a>

## Use your own files

1. ### Connect your files

   [Link your storage](https://www.bytescale.com/docs/processing-external-files.md), or [upload them](https://www.bytescale.com/signin)
2. ### Change the URL

   Swap “raw” for “audio” and [add settings](https://www.bytescale.com/docs/processing-files.md)
3. ### Put it on your page

   Copy the [player code](https://www.bytescale.com/docs/audio-processing-api/convert.md#play-it)

<a id="take-uploads"></a>

## Add uploads to your app

Upload Widget

```html
<script src="https://js.bytescale.com/upload-widget/v4"></script>
<script>
  Bytescale.UploadWidget.open({
    apiKey: "public_…",
    maxFileCount: 10
  }).then(files => {
    console.log(files.map(x => x.fileUrl));
  });
</script>
```

```
import { UploadManager } from "@bytescale/sdk";

const manager = new UploadManager({
  apiKey: "public_…"
});

const { fileUrl } = await manager.upload({ data: file });
console.log(fileUrl);
```

```bash
curl --data-binary @launch.jpg \
  -H "Content-Type: image/jpeg" \
  -H "Authorization: Bearer public_…" \
  https://api.bytescale.com/v2/accounts/abc1234/uploads/binary
```

Your public API key is in the [dashboard](https://www.bytescale.com/signin).

- [Upload Widget A ready-made file picker for React, Angular, Vue and plain JavaScript](https://www.bytescale.com/docs/upload-widget.md)
- [JavaScript SDK Your own design, with uploads from the browser or Node.js](https://www.bytescale.com/docs/uploading-with-javascript.md)
- [REST API Uploads from any language, or a terminal](https://www.bytescale.com/docs/uploading-with-curl.md)

<a id="use-uploads"></a>

## Then transform and optimize them

- [Image Processing API Resize, crop, convert and optimize any image](https://www.bytescale.com/docs/image-processing-api.md)
- [Video Processing API Convert, trim, crop and stream any video](https://www.bytescale.com/docs/video-processing-api.md)
- [Audio Processing API Convert, trim, level and stream any recording](https://www.bytescale.com/docs/audio-processing-api.md)
