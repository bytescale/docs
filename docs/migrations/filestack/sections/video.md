> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="video"></a>

## Video transformations

Filestack transcodes video with the `video_convert` task. In the examples, replace `VIDEO_HANDLE` with a Filestack handle for a video. On Bytescale, use a `/video/` URL and choose the output with `f`.

Both are asynchronous. A Filestack `video_convert` URL returns JSON, and you request it again until `status` is `completed` and `data.url` holds the result.

A Bytescale `/video/` URL returns JSON that describes the transcoding job. To get the video itself, add the `a` parameter to the same URL, for example `&a=/video.mp4`. That URL returns 404 with the job's status until the video is ready, then it returns the video, so you can use it as the address of the video in your app.

Bytescale stores the output for you, so `video_convert`'s `location`, `path`, `bucket` and `access` options have no counterpart, and HLS output does not need your own S3 bucket.

For every parameter and its accepted values, see the [Video Processing API](https://www.bytescale.com/docs/video-processing-api.md).

<a id="video-format"></a>

### Output format

For HLS outputs, keep each variant's parameters next to each other. For example, `h=480&q=6&h=1080&q=8` is two variants (`h=480&q=6`, `h=1080&q=8`) whereas `h=480&h=1080&q=8&q=6` is 3 variants (`h=480`, `h=1080&q=8`, `q=6`), where a default `q` value would be used for the 1st variant, and a default `h` value for the 3rd variant.

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `video_convert=preset:h264`<br>`video_convert=preset:mp4` | `f=mp4-h264` | MP4 with H.264. `preset:h264` is Filestack's default. Always set `f` on Bytescale: without it, a `/video/` URL returns a web page with a video player. |
| `video_convert=preset:h265.4K` | `f=mp4-h265` | MP4 with H.265. Bytescale's format does not set a size, so add `w=3840&h=2160` if you need 4K output. |
| `video_convert=preset:webm.vp8`<br>`video_convert=preset:webm` | `f=webm-vp8` | WebM with VP8. Filestack's docs do not say which codec `preset:webm` uses, so pick `f=webm-vp8` or `f=webm-vp9`. |
| `video_convert=preset:webm.vp9` | `f=webm-vp9` | WebM with VP9. |
| `video_convert=preset:hls.variant`<br>`video_convert=preset:hls.variant.playlist` | `f=hls-h264` | HLS with H.264. The finished job gives the URL of the M3U8 playlist. `f=hls-h265` uses H.265. |
| `video_convert=quality:[480p,1080p]` | `h=480&h=1080` | The variants of an HLS stream. On Bytescale, repeat the size or bitrate parameters once per variant, keeping each variant's parameters together: `h=480&br=1500&h=1080&br=5000` is two variants. A custom Filestack variant, `<width>x<height>@<bitrate>`, becomes `w`, `h` and `br`. Up to 10 variants. |
| `video_info` | `f=meta` | Returns JSON describing the video: its size, duration, frame rate and codecs. |

<a id="video-size"></a>

### Size

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `video_convert=width:<px>`<br>`video_convert=height:<px>` | `w=<int>`<br>`h=<int>` | Pixels. Bytescale accepts 1 to 8192. With only one of them, the other follows the aspect ratio. |
| `video_convert=aspect_mode:constrain` | `fit=max` | Fits the video inside the width and height without adding bars, keeping the aspect ratio. |
| `video_convert=aspect_mode:crop` | `fit=crop` | Fills the width and height and crops what overflows. Use `crop` to choose the part that is kept: `crop=center`, `crop=top`, `crop=bottom-left` and so on. |
| `video_convert=aspect_mode:stretch` | `fit=stretch` | Stretches to the width and height, ignoring the aspect ratio. |
| `video_convert=aspect_mode:preserve` |  | Leave out `w` and `h`: Bytescale then keeps the original size. |
| `video_convert=upscale:false` | `fit=shrink` | Never enlarges a video that is smaller than the width and height. Filestack upscales by default, which is what `fit=max` does. |

<a id="video-encoding"></a>

### Encoding

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `video_convert=video_bitrate:<kbps>` | `br=<int>&brm=vbr` | Kilobits per second. For H.264 and H.265, Bytescale's default bitrate mode is quality-based (`brm=qbr`), where `br` is only a maximum and `q` sets the quality. Add `brm=vbr` to make `br` the average bitrate, or `brm=cbr` to hold it constant. |
| `video_convert=fps:<1-300>` | `fps=<number>` | Frames per second. Bytescale accepts 1 to 120. |
| `video_convert=keyframe_interval:<frames>` | `gop=<int>` | The number of frames between key frames. Filestack's default is 250. |
| `video_convert=two_pass:true` | `p=mhq` | Multi-pass encoding, for H.264 and H.265 only. It is billed at a higher rate. `p=shq` is a single pass at higher quality than the default. |
| `video_convert=audio_bitrate:<kbps>` | `abr=<number>` | The bitrate of the video's audio track, in kilobits per second. Bytescale accepts a fixed list of values for each format, such as 96, 128, 192 and 256. |
| `video_convert=audio_sample_rate:<Hz>` | `asr=<number>` | Filestack takes hertz and Bytescale takes kilohertz, so divide by 1000: `audio_sample_rate:48000` becomes `asr=48`. |

<a id="video-trimming"></a>

### Trimming and muting

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `video_convert=clip_offset:<hh:mm:ss>` | `ts=<seconds>` | Where the output starts. Bytescale takes seconds, so `clip_offset:00:01:30` becomes `ts=90`. |
| `video_convert=clip_length:<hh:mm:ss>` | `te=<seconds>` | Filestack takes the length of the clip. Bytescale takes the time in the original video where the clip ends, so add the offset to the length: a 20-second clip starting at 00:01:30 is `ts=90&te=110`. |
| `video_cut=from:<start>,to:<end>` | `ts=<seconds>&te=<seconds>` | Keeps the part of the video between two times. |
| `video_convert=mute_audio_tracks:true`<br>`video_noaudio` | `mute=true` | Removes the audio track. |

<a id="video-thumbnails"></a>

### Thumbnails

Filestack makes a thumbnail with a `video_convert` job, which returns JSON. On Bytescale, request the video through `/image/`: the response is the image itself, and every image parameter works on it.

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `video_convert=preset:thumbnail` | `/image/` | With no `t`, Bytescale picks a frame near the start of the video. |
| `video_convert=thumbnail_offset:<n>s` | `t=<seconds>` | The time to take the frame from, in seconds. |
| `video_convert=thumbnail_offset:<n>f` | `t=<seconds>` | Filestack counts frames from the start of the video. Bytescale takes seconds, with up to two decimal places that count frames within that second: frame 123 of a 25 fps video is `t=4.23`. |
| `video_convert=thumbnail_offset:auto` | `t=auto` | Filestack picks a random frame. Bytescale picks one near the start of the video. |

Examples

Transcode to 720p H.264, cropping to fit

Filestack `https://cdn.filestackcontent.com/video_convert=preset:h264,width:1280,height:720,aspect_mode:crop/VIDEO_HANDLE`

Bytescale `https://upcdn.io/W142hJk/video/launch.mp4?f=mp4-h264&w=1280&h=720&fit=crop`

Get a poster image from two seconds into the video

Filestack `https://cdn.filestackcontent.com/video_convert=preset:thumbnail,thumbnail_offset:2s/VIDEO_HANDLE`

Bytescale `https://upcdn.io/W142hJk/image/launch.mp4?t=2&f=jpg`
