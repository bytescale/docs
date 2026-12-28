> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="video"></a>

## Video transformations

Cloudinary's `/video/upload/` transformations map to the Video Processing API. On Cloudinary the extension and `vc_` choose the container and codec. On Bytescale the `f` parameter chooses both at once.

The delivery differs. A Cloudinary video URL returns the video itself, transcoding it on the first request. A Bytescale `/video/` URL starts a transcoding job on the first request.

A Bytescale `/video/` URL returns JSON that describes the transcoding job. To get the video itself, add the `a` parameter to the same URL, for example `&a=/video.mp4`. That URL returns 404 with the job's status until the video is ready, then it returns the video, so you can use it as the address of the video in your app.

For every parameter and its accepted values, see the [Video Processing API](https://www.bytescale.com/docs/video-processing-api.md).

<a id="video-format"></a>

### Output format and codec

For HLS outputs, keep each variant's parameters next to each other. For example, `h=480&q=6&h=1080&q=8` is two variants (`h=480&q=6`, `h=1080&q=8`) whereas `h=480&h=1080&q=8&q=6` is 3 variants (`h=480`, `h=1080&q=8`, `q=6`), where a default `q` value would be used for the 1st variant, and a default `h` value for the 3rd variant.

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `.mp4`<br>`f_mp4`<br>`vc_h264` | `/video/`<br>`f=mp4-h264` | MP4 with H.264, which is Cloudinary's default for `.mp4`. Always set `f` on Bytescale: without it, a `/video/` URL returns a web page with a video player. |
| `vc_h265` | `f=mp4-h265` | MP4 with H.265. |
| `.webm`<br>`f_webm`<br>`vc_vp9` | `f=webm-vp9` | WebM with VP9. |
| `vc_vp8` | `f=webm-vp8` | WebM with VP8. |
| `vc_auto` |  | Nothing to add. Each Bytescale format already uses the usual codec and audio settings for its container. |
| `sp_auto`<br>`.m3u8` | `f=hls-h264` | HLS with adaptive bitrate. Cloudinary chooses the sizes of the stream itself. On Bytescale you list them, as in the next row. `f=hls-h265` uses H.265. |
| `sp_auto:maxres_720p`<br>`sp_hd` | `h=360&h=540&h=720` | The variants of the HLS stream. Repeat the size, quality or bitrate parameters once per variant, keeping each variant's parameters together. Up to 10 variants. Cloudinary's ladder runs 360, 540, 720, 1080, 1440 and 2160 pixels high. |

<a id="video-size"></a>

### Size

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `c_scale,w_<px>`<br>`c_scale,h_<px>` | `w=<int>`<br>`h=<int>` | Sets one dimension. The other follows the aspect ratio. Bytescale accepts 1 to 8192. |
| `c_scale,w_0.5`<br>`c_scale,h_0.5` | `w=50pc`<br>`h=50pc` | Multiply the fraction by 100 and add a `pc` suffix. Each rendition uses the corresponding dimension of the oriented source. Bytescale rounds the resulting dimensions down to even pixels. |
| `c_scale,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=stretch` | Resizes to both dimensions exactly, ignoring the aspect ratio. |
| `c_fit,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=max` | Fits the video inside both dimensions, keeping the aspect ratio. |
| `c_limit,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=shrink` | Like `c_fit`, but never enlarges a video that is already smaller. |
| `c_fill,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=crop` | Fills both dimensions and crops what overflows. |
| `c_fill,g_north`<br>`c_fill,g_south_east` | `crop=top`<br>`crop=bottom-right` | With `c_fill`, the part of the frame that is kept. Bytescale has the same nine positions as for images: `center`, `top`, `bottom`, `left`, `right` and the four corners. |

<a id="video-encoding"></a>

### Quality, bitrate and frame rate

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `q_auto`<br>`q_auto:best`<br>`q_auto:good`<br>`q_auto:eco`<br>`q_auto:low` |  | Leave `q` out, and Bytescale uses its default quality of 80. It has no automatic quality levels for video, so set `q` yourself for a smaller or sharper video. |
| `q_<1-100>` | `q=<int>` | Quality, for H.264 and H.265. Bytescale accepts 11 to 100. The two scales are not the same, so compare the results. For WebM, set the bitrate with `br` instead. |
| `br_<n>k`<br>`br_<n>m` | `br=<int>` | The video bitrate. Bytescale takes kilobits per second as a plain number: `br_500k` becomes `br=500` and `br_2m` becomes `br=2000`. |
| `br_<n>k:constant` | `br=<int>&brm=cbr` | A constant bitrate. Without `brm`, Bytescale treats `br` as a limit for H.264 and H.265, and as an average for WebM. |
| `br_av:video_(value_<n>k);audio_(value_<n>k)` | `br=<int>&abr=<number>` | Separate video and audio bitrates, in kilobits per second. `abr` takes one of a fixed list of values, such as 96, 128 or 192. |
| `fps_<n>` | `fps=<number>` | The frame rate, from 1 to 120. |
| `ki_<seconds>` | `gop=<int>` | The keyframe interval. Cloudinary takes seconds and Bytescale takes frames, so multiply by the frame rate: `ki_2` at 30 frames per second becomes `gop=60`. |

<a id="video-audio"></a>

### Audio track

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `ac_none`<br>`e_volume:mute` | `mute=true` | Removes the audio track. |
| `af_<Hz>` | `asr=<number>` | The audio sample rate. Cloudinary takes hertz and Bytescale takes kilohertz: `af_44100` becomes `asr=44.1`. |

<a id="video-trimming"></a>

### Trimming and joining

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `so_<seconds>` | `ts=<seconds>` | The start time, in seconds. |
| `eo_<seconds>` | `te=<seconds>` | The end time, in seconds from the start of the original video. |
| `du_<seconds>` | `te=<seconds>` | Cloudinary's `du_` is a length. Bytescale currently has no length parameter, so set the end time: `so_10,du_5` becomes `ts=10&te=15`. |
| `fl_splice,l_video:<public_id>/fl_layer_apply` | `append=<path>` | Joins another video to the end. Repeat `append` to join several. |
| `e_loop:<n>` | `rp=<int>` | Repeats the video. Cloudinary counts the extra plays and Bytescale counts all of them, so add 1: `e_loop:2` becomes `rp=3`. |

<a id="video-thumbnails"></a>

### Thumbnails

Cloudinary returns a frame when a video URL ends in an image extension. On Bytescale, request the video through `/image/`. The response is the image itself, and every image parameter works on it.

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `so_<seconds>`<br>`.jpg` | `/image/`<br>`t=<seconds>&f=jpg` | A still image from a point in the video. Bytescale's decimal places count frames within that second, not fractions of a second. |
| `so_auto` | `t=auto` | Lets the service choose the frame. Bytescale chooses one near the start of the video. |

Examples

Transcode to MP4, no larger than 1280 by 720 pixels

Cloudinary `https://res.cloudinary.com/demo/video/upload/c_limit,h_720,w_1280/dog.mp4`

Bytescale `https://upcdn.io/W142hJk/video/launch.mp4?f=mp4-h264&w=1280&h=720&fit=shrink`

Get a JPEG poster image, 640 pixels wide, from two seconds into the video

Cloudinary `https://res.cloudinary.com/demo/video/upload/so_2/c_scale,w_640/dog.jpg`

Bytescale `https://upcdn.io/W142hJk/image/launch.mp4?t=2&w=640&f=jpg`
