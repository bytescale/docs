> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/video-processing-api

# Video Processing API

Convert, trim, crop and stream any video by changing its URL.

https://upcdn.io/W142hJk/video/launch.mp4?f=mp4-h264

<a id="usage"></a>

## Usage

Upload your video in the [dashboard](https://www.bytescale.com/signin), or connect the [storage](https://www.bytescale.com/docs/storage/sources.md) it’s in. Then change its URL:

1. Get the raw URL for your file  
   `https://upcdn.io/W142hJk/raw/launch.mp4`
2. Replace “raw” with “video”  
   `https://upcdn.io/W142hJk/video/launch.mp4`
3. Add parameters to control the output  
   `https://upcdn.io/W142hJk/video/launch.mp4?f=mp4-h264`

Open that URL, and you get JSON with the progress. Once it’s done, the JSON has the finished file’s URL. Without any parameters, you get a page with a player instead, which is handy for a quick check.

<a id="guides"></a>

## Guides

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

<a id="examples"></a>

## Examples

<a id="embedding-videos"></a>

### Example #1: Embedding a video

Use a publicly accessible `f=mp4-h264` URL. Choose player options, then copy the HTML.

<a id="docs-video-embed-transcoding"></a>

#### Transcoding

- [x] **Wait for transcoding**: Starts the player once the file is ready. Turn off for a plain tag if this output is already transcoded.

- [ ] **Show transcode progress**: Shows a status message with the percentage while it transcodes.

- [ ] **Smooth Transcode Progress**: **Results in more code:** the player estimates transcode progress so the percentage updates more smoothly.

<a id="docs-video-embed-playback"></a>

#### Playback

- [x] **Show player controls**: Lets visitors play, pause, and seek with the browser's built-in controls.

- [x] **Show a poster image**: Displays a frame from the video before it plays.

- [ ] **Autoplay**: Browsers generally require video to be muted for autoplay.

- [ ] **Mute**: Starts playback with the sound off.

- [ ] **Loop**: Starts playback again from the beginning when it ends.

```html
<div>
<video data-bytescale-player controls playsinline style="width: 100%; height: auto"
  poster="https://upcdn.io/W142hJk/image/launch.mp4?input=video&amp;t=0&amp;f=webp&amp;f2=jpg"
  data-src="https://upcdn.io/W142hJk/video/launch.mp4?f=mp4-h264&amp;a=/video.mp4"></video>

<script>
(async function () {
  const embed = document.currentScript.parentElement;
  const player = embed.querySelector("[data-bytescale-player]");
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  try {
    while (true) {
      const response = await fetch(player.dataset.src, {
        headers: { Range: "bytes=0-0" }
      });
      if (response.ok) {
        response.body?.cancel();
        break;
      }
      // While transcoding, the URL returns 404 with the job's status.
      if (response.status !== 404) throw new Error(`HTTP ${response.status}`);

      const { status, summary } = await response.json();
      // A successful job can still be waiting for the artifact URL to serve bytes.
      if (!["Created","Pending","Running","Rollback","Cancelling","Succeeded"].includes(status)) throw new Error(status);
      await wait(5000);
    }
    player.src = player.dataset.src;
  } catch (error) {
    console.error("Could not prepare the video.", error);
  }
})();
</script>
</div>
```

<a id="creating-video-thumbnails"></a>

### Example #2: Creating video thumbnails

To create a video thumbnail (also known as a "video poster image"):

**1**

Replace `/raw/` with `/image/` in your video's URL.

**2**

Use the [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)'s querystring parameters to customize your video's thumbnail.

<a id="creating-mp4-videos"></a>

### Example #3: Creating MP4 videos most popular

> MP4 AVC/H.264 output (`f=mp4-h264`) is the cheapest, fastest, and simplest option for video transcoding.

To create an MP4 video file:

**1**

[Upload a video](https://www.bytescale.com/docs.md) or [create an external file source](https://www.bytescale.com/docs/storage/sources.md).

**2**

Replace `/raw/` with `/video/` in the video's URL, and then append `?f=mp4-h264` to the URL.

**3**

Navigate to the URL (i.e. request the URL using a simple `GET` request).

**4**

Wait for `status: "Succeeded"` in the JSON response (see [waiting for transcoding](https://www.bytescale.com/docs/video-processing-api.md#waiting-for-transcoding)).

**5**

The result will contain a URL to the MP4 video:

```
https://upcdn.io/W142hJk/video/launch.mp4?f=mp4-h264
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessVideoJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessVideoJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916669389,
  "status": "Succeeded",
  "summary": {
    "result": {
      "type": "Artifact",
      "artifact": "/video.mp4",
      "artifactUrl": "https://upcdn.io/W142hJk/video/launch.mp4!f=mp4-h264&a=/video.mp4"
    }
  }
}
```

<a id="creating-webm-videos"></a>

### Example #4: Creating WebM videos

> WebM output (`f=webm-vp8` and `f=webm-vp9`) takes **considerably** longer to transcode than MP4 and HLS. However, VP9 may offer a better video quality to file size ratio than MP4 and HLS encoded with H.264. Like H.264, VP9 is supported by most browsers.

To create a WebM video file:

**1**

[Upload a video](https://www.bytescale.com/docs.md) or [create an external file source](https://www.bytescale.com/docs/storage/sources.md).

**2**

Replace `/raw/` with `/video/` in the video's URL, and then append `?f=webm-vp9` to the URL.

**3**

Navigate to the URL (i.e. request the URL using a simple `GET` request).

**4**

Wait for `status: "Succeeded"` in the JSON response (see [waiting for transcoding](https://www.bytescale.com/docs/video-processing-api.md#waiting-for-transcoding)).

**5**

The result will contain a URL to the WebM video:

```
https://upcdn.io/W142hJk/video/launch.mp4?f=webm-vp9
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessVideoJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessVideoJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916669389,
  "status": "Succeeded",
  "summary": {
    "result": {
      "type": "Artifact",
      "artifact": "/video.webm",
      "artifactUrl": "https://upcdn.io/W142hJk/video/launch.mp4!f=webm-vp9&a=/video.webm"
    }
  }
}
```

<a id="creating-hls-videos"></a>

### Example #5: Creating HLS videos with multiple resolutions

> HLS output (`f=hls-h264` and `f=hls-h265`) reduces bandwidth by providing multiple bitrates (ABR) for devices to switch between. Only H.264 is widely supported by browsers.

To create an HTTP Live Streaming (HLS) video file:

**1**

[Upload a video](https://www.bytescale.com/docs.md) or [create an external file source](https://www.bytescale.com/docs/storage/sources.md).

**2**

Replace `/raw/` with `/video/` in the video's URL, and then append `?f=hls-h264` to the URL.

**2a**

Add parameters from the [Video Transcoding API](https://www.bytescale.com/docs/video-processing-api/reference.md#video-transcoding-api), [Video Compression API](https://www.bytescale.com/docs/video-processing-api/reference.md#video-compression-api), or [Video Resizing API](https://www.bytescale.com/docs/video-processing-api/reference.md#video-resizing-api).

**2b**

You can create adaptive bitrate (ABR) videos by specifying multiple groups of resolution and/or bitrate parameters. The end-user's video player will automatically switch to the most appropriate variant during playback.

**2c**

You can specify up to 10 variants per video. Each variant's parameters must be adjacent on the querystring. For example: `h=480&q=6&h=1080&q=8` specifies 2 variants, whereas `h=480&h=1080&q=6&q=8` specifies 3 variants (which would most likely be a mistake). You can add `next=true` between groups of parameters to forcefully split them into separate variants.

**3**

Navigate to the URL (i.e. request the URL using a simple `GET` request).

**4**

Wait for `status: "Succeeded"` in the JSON response (see [waiting for transcoding](https://www.bytescale.com/docs/video-processing-api.md#waiting-for-transcoding)).

**5**

The result will contain a URL to the HTTP Live Streaming (HLS) video:

```
https://upcdn.io/W142hJk/video/launch.mp4?f=hls-h264&h=480&q=6&h=1080&q=8
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessVideoJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessVideoJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916669389,
  "status": "Succeeded",
  "summary": {
    "result": {
      "type": "Artifact",
      "artifact": "/video.m3u8",
      "artifactUrl": "https://upcdn.io/W142hJk/video/launch.mp4!f=hls-h264&h=480&q=6&h=1080&q=8&a=/video.m3u8"
    }
  }
}
```

<a id="extracting-video-metadata"></a>

### Example #6: Extracting video metadata

The [Video Metadata API](https://www.bytescale.com/docs/video-processing-api/reference.md#video-metadata-api) allows you to extract the video's duration, resolution, frame rate, and more.

To extract a video's duration and resolution using JavaScript:

```html
<!DOCTYPE html>
<html>
<body>
  <p>Please wait, loading video metadata...</p>
  <script>
    async function getVideoDurationAndDimensions() {
      const response = await fetch("https://upcdn.io/W142hJk/video/launch.mp4?f=meta");
      const jsonData = await response.json();
      const videoTrack = (jsonData.tracks ?? []).find(x => x.type === "Video");
      if (videoTrack === undefined) {
        alert("Cannot find video metadata.")
      }
      else {
        alert([
          `Duration (seconds): ${videoTrack.duration}`,
          `Width (pixels): ${videoTrack.width}`,
          `Height (pixels): ${videoTrack.height}`,
        ].join("\n"))
      }
    }
    getVideoDurationAndDimensions().then(() => {}, e => alert(`Error: ${e}`))
  </script>
</body>
</html>
```

<a id="waiting-for-transcoding"></a>

## Waiting for Transcoding

Bytescale transcodes a video the first time its URL is requested. Until the transcode finishes, the URL does not return the video file:

- A `/video/` URL with an output format, such as `?f=mp4-h264`, returns 200 with JSON that describes the transcode job. Its `status` moves from `Pending` to `Running` to `Succeeded`, and `summary.result.artifactUrl` then holds the URL of the video file.
- The video file's URL, which is the same URL with `&a=/video.mp4` added, returns 404 with the same JSON until the file is ready. After that it returns the video file. Requesting this URL also starts the transcode.

The 404 response while the job runs:

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessVideoJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessVideoJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916631402,
  "status": "Running",
  "summary": {
    "progress": 27,
    "progressLastUpdated": 1686916631402
  }
}
```

`summary.progress` is the percentage complete. If the job fails, the URL keeps returning 404 and `status` is `Failed`.

Give the `<video>` element the video file's URL once the artifact request succeeds. A browser does not retry after a 404. If the artifact request returns 404 with a transcode job still in progress, request the URL again after a few seconds. Stop and report the error for other failures, or if the job's `status` is `Failed` or `Cancelled`. The [embed code](https://www.bytescale.com/docs/video-processing-api.md#embedding-videos) handles these checks.

A transcoded file is kept in the [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md), so from then on its URL returns the video file straight away.

<a id="supported-video-inputs"></a>

## Supported Inputs

The Video Processing API can generate video outputs from the following input file types:

| File Extension(s) | Video Container | Video Codecs |
| --- | --- | --- |
| .gif | No Container | GIF 87a, GIF 89a |
| .m2v, .mpeg, .mpg | No Container | AVC (H.264), DV/DVCPRO, HEVC (H.265), MPEG-1, MPEG-2 |
| .3g2 | 3G2 | AVC (H.264), H.263, MPEG-4 part 2 |
| .3gp | 3GP | AVC (H.264), H.263, MPEG-4 part 2 |
| .wmv | Advanced Systems Format (ASF) | VC-1 |
| .flv | Adobe Flash | AVC (H.264), Flash 9 File, H.263 |
| .avi | Audio Video Interleave (AVI) | Uncompressed, Canopus HQ, DivX/Xvid, DV/DVCPRO, MJPEG |
| .mxf | Interoperable Master Format (IMF) | Apple ProRes, JPEG 2000 (J2K) |
| .mxf | Material Exchange Format (MXF) | Uncompressed, AVC (H.264), AVC Intra 50/100, Apple ProRes (4444, 4444 XQ, 422, 422 HQ, LT, Proxy), DV/DVCPRO, DV25, DV50, DVCPro HD, JPEG 2000 (J2K), MPEG-2, Panasonic P2, SonyXDCam, SonyXDCam MPEG-4 Proxy, VC-3 |
| .mkv | Matroska | AVC (H.264), MPEG-2, MPEG-4 part 2, PCM, VC-1 |
| .mpg, .mpeg, .m2p, .ps | MPEG Program Streams (MPEG-PS) | MPEG-2 |
| .m2t, .ts, .tsv | MPEG Transport Streams (MPEG-TS) | AVC (H.264), HEVC (H.265), MPEG-2, VC-1 |
| .dat, .m1v, .mpeg, .mpg, .mpv | MPEG-1 System Streams | MPEG-1, MPEG-2 |
| .mp4, .mpeg4 | MPEG-4 | Uncompressed, DivX/Xvid, H.261, H.262, H.263, AVC (H.264), AVC Intra 50/100, HEVC (H.265), JPEG 2000, MPEG-2, MPEG-4 part 2, VC-1 |
| .mov, .qt | QuickTime | Uncompressed, Apple ProRes (4444, 4444 XQ, 422, 422 HQ, LT, Proxy), DV/DVCPRO, DivX/Xvid, H.261, H.262, H.263, AVC (H.264), AVC Intra 50/100, HEVC (H.265), JPEG 2000 (J2K), MJPEG, MPEG-2, MPEG-4 part 2, QuickTime Animation (RLE) |
| .webm | WebM | VP8, VP9 |

> Bytescale supports up to 16384x16384 inputs for most video codecs. AVC (H.264) inputs are limited to 16384x8192.
>
> Some codec profiles are not supported by Bytescale. It is worth noting that AVC (H.264) High 4:4:4 Predictive is currently not supported. We aim to provide a full list of supported profiles in the near future.

<a id="pricing"></a>

## Video pricing

The Video Processing API is available on all Bytescale Plans.

<a id="price-list"></a>

### Video price list

Your processing quota (see [pricing](https://www.bytescale.com/pricing)) is consumed by the output video's duration multiplied by a "processing multiplier": the codec, resolution, and framerate of your output video determine the "processing multiplier" that will be used.

Videos can be played an unlimited number of times.

Your processing quota will only be deducted once per URL: for the very first request to the URL.

There is a minimum billable duration of 10 seconds per video.

> **Video billing example:**
>
> A 60-second video encoded to H.264 in HD at 30 FPS would consume 205.8 seconds (60 × 3.43) from your monthly processing quota.
>
> If the video is initially played in January 2026, and is then played 100k times for the following 2 years, then you would be billed 205.8 seconds in January 2026 and 0 seconds in all the following months. (This assumes you never clear your [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md)).

| Codec | Resolution | Framerate | Processing Multiplier |
| --- | --- | --- | --- |
| H.264 | SD | 30 | 1.50 |
|  |  | 60 | 2.15 |
|  |  | 120 | 2.59 |
|  | HD | 30 | 3.43 |
|  |  | 60 | 4.30 |
|  |  | 120 | 5.15 |
|  | 4K | 30 | 6.86 |
|  |  | 60 | 8.58 |
|  |  | 120 | 10.29 |
| H.265 | SD | 30 | 5.49 |
|  |  | 60 | 6.86 |
|  |  | 120 | 8.23 |
|  | HD | 30 | 10.98 |
|  |  | 60 | 13.72 |
|  |  | 120 | 16.46 |
|  | 4K | 30 | 21.95 |
|  |  | 60 | 27.43 |
|  |  | 120 | 32.92 |
| VP8 | SD | 30 | 3.09 |
|  |  | 60 | 5.40 |
|  |  | 120 | 6.18 |
|  | HD | 30 | 6.18 |
|  |  | 60 | 10.80 |
|  |  | 120 | 12.35 |
|  | 4K | 30 | 12.35 |
|  |  | 60 | 21.60 |
|  |  | 120 | 24.69 |
| VP9 | SD | 30 | 3.43 |
|  |  | 60 | 6.00 |
|  |  | 120 | 6.86 |
|  | HD | 30 | 6.86 |
|  |  | 60 | 12.00 |
|  |  | 120 | 13.72 |
|  | 4K | 30 | 13.72 |
|  |  | 60 | 24.00 |
|  |  | 120 | 27.43 |

<a id="resolution-calculation"></a>

### Video resolutions

Video resolution is measured using the output video's **smallest dimension**:

| Resolution | Min Resolution | Max Resolution |
| --- | --- | --- |
| SD | 1 | 719 |
| HD | 720 | 1080 |
| 4K | 1081 | 2160 |

> **Video resolution example:**
>
> An ultrawide 1800×710 video would be considered SD as its smallest dimension falls within the range of the SD definition above.

<a id="hls-price"></a>

### HLS video pricing

When using `f=hls-h264` or `f=hls-h265`, your processing quota is consumed per HLS variant.

The default behavior for HLS outputs is to produce one HLS H.264 variant at 30 FPS using the input video's dimensions.

You can change this behavior using the querystring parameters documented on this page.

> **Real-time HLS pricing** Deprecated
>
> For existing `f=hls-h264-rt` and `f=hls-h265-rt` URLs, each real-time variant (`rt=true` or `rt=auto`) adds 10 seconds to its billable duration.
>
> Given an input video of 60 seconds and the querystring `?f=hls-h264-rt&q=4&q=6&q=8&rt=false`, you would be billed:
>
> - 3×60 seconds for 3× HLS variants (`q=4&q=6&q=8`).
> - 2×10 seconds for 2× HLS variants using real-time transcoding.
>
>   - The first two variants on the querystring (`q=4&q=6`) do not specify `rt` parameters, so will default to `rt=auto`.
>   - Per the pricing above, real-time variants incur an additional 10 seconds of billable duration.
> - 200 seconds total billed duration: 3×60 + 2×10

<a id="professional-pricing"></a>

### Professional features

Bytescale offers several professional video transcoding features that carry an additional charge.

A multiplier of `1.6` is applied to the above price table when any of the following professional features are enabled:

| Field | Query parameter/value | Description |
| --- | --- | --- |
| Encoding Passes | `p=mhq` | Use multi-pass HQ encoding for the highest quality. Supported by H.264 and H.265. |
| Bitrate Optimizer | `bo=-1`, `bo=1`, `bo=2`, `bo=3` | Reduce noise and file size, especially in low-light video. Use -1 for automatic optimization, or strengths 1 (lowest) to 3 (highest). |
| Timecode Overlay | `tc=true` | Burn a running timecode into the video. Font size, text prefix and position apply when the overlay is enabled. Not supported by WebM (VP9). |
| Timecode Font Size | `tcs=xs`, `tcs=sm`, `tcs=md`, `tcs=lg` | Set the timecode text size to 10, 16, 32 or 48 pt, respectively. |
| Timecode Text Prefix | `tct=Time` | Add text before the running timecode. For example, tct=Time uses Time as the prefix. |
| Timecode Position | `tcp=top` | Choose where to display the timecode. For example, top places it at the top center of the frame. |
