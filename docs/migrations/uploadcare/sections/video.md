> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="video"></a>

## Video transformations

Most of Uploadcare's video processing is not done by URL. You start a job by sending a path such as `:uuid/video/-/size/1280x720/-/format/mp4/` to its REST API, and the same path works as a CDN URL only once the job has finished. Two things are done by URL: `videoframe`, which returns a still image, and `adaptive_video`, which returns an HLS playlist.

On Bytescale, a `/video/` URL does all of it, and there is no separate job to start: the first request to the URL starts the transcode. The tables below map the operations in an Uploadcare job path to the parameters of that URL.

A Bytescale `/video/` URL returns JSON that describes the transcoding job. To get the video itself, add the `a` parameter to the same URL, for example `&a=/video.mp4`. That URL returns 404 with the job's status until the video is ready, then it returns the video, so you can use it as the address of the video in your app.

For every parameter and its accepted values, see the [Video Processing API](https://www.bytescale.com/docs/video-processing-api.md).

<a id="video-format"></a>

### Output format

For HLS outputs, keep each variant's parameters next to each other. For example, `h=480&q=6&h=1080&q=8` is two variants (`h=480&q=6`, `h=1080&q=8`) whereas `h=480&h=1080&q=8&q=6` is 3 variants (`h=480`, `h=1080&q=8`, `q=6`), where a default `q` value would be used for the 1st variant, and a default `h` value for the 3rd variant.

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `:uuid/video/`<br>`-/format/mp4/` | `/video/`<br>`f=mp4-h264` | MP4 with H.264, which is Uploadcare's default. Always set `f` on Bytescale: without it, a `/video/` URL returns a web page with a video player. |
| `-/format/webm/` | `f=webm-vp9`<br>`f=webm-vp8` | WebM. Uploadcare chooses between VP8 and VP9 itself. On Bytescale you choose. |
| `:uuid/adaptive_video/` | `f=hls-h264` | HLS. Uploadcare prepares the stream when the file is uploaded, and its sizes are a project setting. Bytescale prepares it on the first request, and the sizes are parameters. `f=hls-h265` uses H.265. |
| `360p, 720p, 1080p` | `h=360&h=720&h=1080` | The variants of the HLS stream, shown here for Uploadcare's default project setting. Repeat the size or bitrate parameters once per variant, keeping each variant's parameters together. Up to 10 variants. |

<a id="video-size"></a>

### Size and quality

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `-/size/<width>x<height>/`<br>`-/size/<width>x<height>/preserve_ratio/` | `w=<int>&h=<int>&fit=shrink` | Shrinks the video to fit inside both dimensions, keeping the aspect ratio. Uploadcare never enlarges a video, which is what `fit=shrink` does. Bytescale accepts 1 to 8192 and does not need multiples of 4. |
| `-/size/<width>x/`<br>`-/size/x<height>/` | `w=<int>&fit=shrink`<br>`h=<int>&fit=shrink` | Sets one dimension. The other follows the aspect ratio. |
| `-/size/<width>x<height>/change_ratio/` | `w=<int>&h=<int>&fit=stretch` | Resizes to both dimensions exactly, ignoring the aspect ratio. Bytescale also enlarges smaller videos to that size. |
| `-/size/<width>x<height>/scale_crop/` | `w=<int>&h=<int>&fit=crop` | Fills both dimensions and crops what overflows. Use `crop` to choose the part that is kept, such as `crop=center` or `crop=top`. Bytescale also enlarges smaller videos to that size. |
| `-/quality/lightest/`<br>`-/quality/lighter/`<br>`-/quality/normal/`<br>`-/quality/better/`<br>`-/quality/best/` | `q=<int>` | Uploadcare has five named levels. Bytescale takes a number from 11 to 100 for H.264 and H.265, with no fixed conversion between the two, so compare the results. For WebM, set the bitrate with `br` instead. |

<a id="video-trimming"></a>

### Trimming

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `-/cut/<start>/<length>/` | `ts=<seconds>&te=<seconds>` | Uploadcare takes a start time and a length, as `HHH:MM:SS.sss` or seconds. Bytescale takes the start and end times, in seconds, so the end is the start plus the length: `-/cut/00:01:30/20/` becomes `ts=90&te=110`. |
| `-/cut/<start>/end/` | `ts=<seconds>` | Keeps everything from the start time to the end of the video. |

<a id="video-thumbnails"></a>

### Thumbnails

On Bytescale, request the video through `/image/`. The response is the image itself, and every image parameter works on it, just as Uploadcare's image operations work after `videoframe`.

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `:uuid/videoframe/<HH:MM:SS>/`<br>`:uuid/videoframe/<n>s/` | `/image/`<br>`t=<seconds>` | A still image from a point in the video. Bytescale takes seconds, so `00:01:23` becomes `t=83`. Its decimal places count frames within that second, not fractions of a second. Uploadcare always returns a PNG, so add `f=png` if you need one. |
| `-/thumbs~<n>/` | `batch=true&duration=<seconds>` | Several thumbnails spread along the video. Uploadcare makes up to 50 in a video job and stores them as a group. Bytescale makes up to 10 per request, covering `duration` seconds from `t`, and returns JSON that lists them. For a single thumbnail, use `t` on its own. |

<a id="video-animated"></a>

### Animated images

Uploadcare's `gif2video` turns an animated image into a video on the fly. On Bytescale, request the GIF through `/video/`. It is transcoded as a job, like any other video.

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `:uuid/gif2video/`<br>`:uuid/gif2video/-/format/mp4/` | `/video/`<br>`f=mp4-h264` | Converts an animated GIF to an MP4. |
| `:uuid/gif2video/-/format/webm/` | `f=webm-vp9` | Converts an animated GIF to a WebM. |
| `:uuid/gif2video/-/resize/<width>x/`<br>`:uuid/gif2video/-/preview/<width>x<height>/` | `w=<int>`<br>`w=<int>&h=<int>&fit=shrink` | Sizes the video with the video parameters above. |

Examples

Transcode to MP4, no larger than 1280 by 720 pixels

Uploadcare `https://YOUR_SUBDOMAIN.ucarecd.net/VIDEO_UUID/video/-/size/1280x720/-/format/mp4/`

Bytescale `https://upcdn.io/W142hJk/video/launch.mp4?f=mp4-h264&w=1280&h=720&fit=shrink`

Get a JPEG poster image, 640 pixels wide, from two seconds into the video

Uploadcare `https://examples.ucarecd.net/e879b607-e881-4f2e-8788-9c3297f28db6/videoframe/00:00:02/-/resize/640x/-/format/jpeg/`

Bytescale `https://upcdn.io/W142hJk/image/launch.mp4?t=2&w=640&f=jpg`
