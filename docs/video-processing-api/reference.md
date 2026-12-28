> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/video-processing-api/reference

# Video API reference

Every parameter of the [Video Processing API](https://www.bytescale.com/docs/video-processing-api.md). Add them to a file’s URL after a `?`, with an `&` between them.

<a id="video-metadata-api"></a>

## Video Metadata API

Use the Video Metadata API to extract the duration, resolution, FPS, and other information from a video.

**Instructions:**

1. Replace `raw` with `video` in your video URL.
2. Append `?f=meta` to the URL.
3. The result will be a JSON payload describing the video's tracks (see below).

**Example video metadata JSON response:**

```json
{
  "tracks": [
    {
      "bitRate": 2500000,
      "chromaSubsampling": "4:2:0",
      "codec": "AVC",
      "codecId": "avc1",
      "colorSpace": "YUV",
      "duration": 766.08,
      "frameCount": 19152,
      "frameRate": 25,
      "height": 576,
      "rotation": 0,
      "scanType": "Progressive",
      "type": "Video",
      "width": 720
    },
    {
      "bitRate": 159980,
      "bitRateMode": "VBR",
      "channels": 2,
      "codec": "AAC",
      "codecId": "mp4a-40-2",
      "frameCount": 35875,
      "frameRate": 46.875,
      "samplingRate": 48000,
      "title": "Stereo",
      "type": "Audio"
    }
  ]
}
```

<a id="video-transcoding-api"></a>

## Video Transcoding API

Use the Video Transcoding API to encode your videos into a specific format.

[Convert to MP4](https://www.bytescale.com/docs/video-processing-api/convert.md)[Convert to HLS](https://www.bytescale.com/docs/video-processing-api/stream.md)[Remove the sound](https://www.bytescale.com/docs/video-processing-api/mute.md)

<a id="f"></a>

### fOutput Format

Use the `f` parameter to change the output format of the video:

| Format | Transcoding | Compression | Browser Support |
| --- | --- | --- | --- |
| `f=webm-vp8` | medium | good | all (except IE11) |
| `f=webm-vp9` | slow | good | all (except IE11) |
| `f=mp4-h264` recommended | fast | good | all |
| `f=mp4-h265` | fast | excellent | limited |
| `f=hls-h264` | fast | good | all (requires SDK) |
| `f=hls-h265` | fast | excellent | none |

Use `f=html-h264` for a hosted player that shows transcoding progress and plays the resulting MP4 (H.264) video once it's ready.

`f=webm-vp8`

Converts (transcodes) the video to WebM (VP8 codec).

**Caveat:** WebM is slower at transcoding than MP4 and HLS.

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the WebM file on job completion.

**Browser support:** all browsers (except Internet Explorer 11 and below)

`f=webm-vp9`

Converts (transcodes) the video to WebM (VP9 codec).

**Caveat:** WebM is slower at transcoding than MP4 and HLS.

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the WebM file on job completion.

**Browser support:** all browsers (except Internet Explorer 11 and below)

`f=mp4-h264`

Converts (transcodes) the video to MPEG-4 (H.264/AVC codec).

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the MP4 file on job completion.

**Browser support:** all browsers

`f=mp4-h265`

Converts (transcodes) the video to MPEG-4 (H.265/HEVC codec).

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the MP4 file on job completion.

**Browser support:** limited (only Chrome and Edge)

`f=hls-h264`

Converts (transcodes) the video to HLS (H.264/AVC codec). Use HLS for adaptive bitrate streaming.

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the M3U8 file on job completion.

**Browser support:** all browsers (requires a video player SDK with HLS support, like Video.js).

`f=hls-h265`

Converts (transcodes) the video to HLS (H.265/HEVC codec). Use HLS for adaptive bitrate streaming.

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the M3U8 file on job completion.

**Browser support:** none

`f=html-h264Default`

Returns a webpage with an embedded video player for H.264. The player uses the first configured rendition and starts playback when the completed artifact is available.

Useful for sharing links to videos and for previewing/debugging video transformation parameters.

**Response:** HTML

**Browser support:** all browsers

`f=meta`

Returns metadata for the video (resolution, dimensions, duration, FPS, etc.).

See the Video Metadata API docs for more information.

**Response:** JSON (video metadata)

<a id="fps"></a>

### fpsFrames Per Second

`fps=<number>`

Sets the output video's frame rate.

Supports decimal places.

<a id="mute"></a>

### mute

`mute=<bool>`

Removes the audio track from the generated video, making it a silent video with no audio or sound.

**Tip:** you can set `mute=true` to hide the Picture in Picture (PiP) button added by FireFox for embedded videos.

Default: false

<a id="video-compression-api"></a>

## Video Compression API

Use the Video Compression API to control the file size of your video.

[Convert to MP4](https://www.bytescale.com/docs/video-processing-api/convert.md)

<a id="q"></a>

### qVideo Quality

`q=<int>`

Sets the video quality, where lower values compress the video more and reduce its file size.

Only supported by `h264` and `h265` formats. Also requires `brm=qbr` (default).

For all other formats (`f`) and bitrate modes (`brm`): use bitrate (`br`) to adjust the video quality.

**Supported values:**

- `11`: lowest quality (and lowest file size).
- `100`: highest quality (and highest file size).

**Supported values (deprecated):**

- `1`: lowest quality (and lowest file size).
- `10`: highest quality (and highest file size).

Please note: support for the deprecated `1` to `10` range will be dropped in the future. Impacted accounts will be notified prior to this change.

Default: 80

<a id="p"></a>

### pVideo Encoding Passes

`p=sDefault`

Single-pass encoding (fastest encoding speed).

`p=shq`

Single-pass encoding (higher quality).

Only supported by `h264` and `h265` formats.

`p=mhq`

Multi-pass encoding (highest quality).

Only supported by `h264` and `h265` formats.

**Professional pricing applies (see video pricing).**

<a id="brm"></a>

### brmVideo Bitrate Mode

`brm=qbrDefault`

Makes the output video track use a quality-defined bitrate (QBR).

The bitrate will be automatically adjusted based on the given quality score (see `q`).

Recommended for most cases, except where you need control over the resulting file size.

`brm=vbrDefault`

Makes the output video track use a variable bitrate (VBR).

More complex scenes will use a higher bitrate, whereas less complex scenes will use a lower bitrate.

`brm=cbr`

Makes the output video track use a constant bitrate (CBR).

<a id="br"></a>

### brVideo Bitrate

`br=<int>`

Sets the output video bitrate (kbps):

- If `brm=qbr` then `br` will be interpreted as a **maximum bitrate** and `q` will dictate the **mean bitrate**.
- If `brm=vbr` then `br` will be interpreted as a **mean bitrate**.
- If `brm=cbr` then `br` will be interpreted as a **constant bitrate**.

Accepts any value between `1` and `100000`.

<a id="abr"></a>

### abrAudio Bitrate

`abr=<int>`

Sets the output audio bitrate (kbps). Higher bitrates give better audio quality and larger files.

Supported values for `f=mp4-h264`, `f=hls-h264` and `f=html-h264`:

- `16`
- `20`
- `24`
- `28`
- `32`
- `40`
- `48`
- `56`
- `64`
- `80`
- `96`
- `112`
- `128`
- `160`
- `192`
- `224`
- `256`
- `288`
- `320`
- `384`
- `448`
- `512`
- `576`

Supported values for `f=webm-vp8` and `f=webm-vp9`:

- `32`
- `40`
- `48`
- `56`
- `64`
- `72`
- `80`
- `88`
- `96`
- `104`
- `112`
- `120`
- `128`
- `136`
- `144`
- `152`
- `160`
- `168`
- `176`
- `184`
- `192`

Default: 96

<a id="asr"></a>

### asrAudio Sample Rate

`asr=<number>`

Sets the output audio sample rate (kHz).

Supported values for `f=mp4-h264`, `f=hls-h264` and `f=html-h264`:

- `8`
- `12`
- `16`
- `22.05`
- `24`
- `32`
- `44.1`
- `48`
- `88.2`
- `96`

Supported values for `f=webm-vp8` and `f=webm-vp9`:

- `16`
- `24`
- `48`

**Note:** the audio sample rate will be automatically adjusted if the provided value is unsupported by the requested audio bitrate for the requested format. For example, if you use H.264 with an audio bitrate of 96kbps, then the audio sample rate will be adjusted to be between 32kHz - 48kHz.

Default: 48

<a id="if"></a>

### ifInput Filter

`if=<int>`

Removes noise (denoises) and compression artifacts from the input video.

- `-1`: automatic noise reduction (default)
- `0`: disable noise reduction
- `1-5`: enable noise reduction (1 = lowest, 5 = highest)

<a id="bo"></a>

### boBitrate Optimizer

`bo=<int>`

Reduces noise and imperceptible signals, enhancing visual quality, while reducing file size.

Most effective on videos with high noise, like those shot in low light.

- `-1`: automatic optimization
- `0`: disable optimization (default)
- `1-3`: enable optimization (1 = lowest, 3 = highest)

**Professional pricing applies (see video pricing).**

<a id="qz"></a>

### qzQuantization

`qz=<int>`

For H.264 and H.265 output, adaptive quantization adjusts how detail is preserved across the video to improve compression and visual quality. WebM accepts this parameter for compatibility and ignores its value.

- `-1`: enables adaptive quantization and lets the encoder choose the settings for your video (default)
- `0`: disables adaptive quantization
- `1-5`: sets the adaptive quantization strength manually (1 = lowest, 5 = highest)

<a id="gop"></a>

### gopGOP Size

`gop=<int>`

Sets the GOP size in frames. This is the keyframe interval: the interval between IDR-frames (keyframes with full picture information).

**This is an advanced setting.**

Manually setting this field can have the following effects:

- Longer GOPs produce smaller file sizes, better quality for static scenes, but slower video seeking and random access.
- Shorter GOPs produce larger file sizes, better quality for dynamic scenes, and faster video seeking and random access.

Bytescale automatically sets this value for you (by default).

This value is in frames.

<a id="rf"></a>

### rfGOP Reference Frames

`rf=<int>`

Sets the number of frames that can be referenced by B-frames and P-frames. Ignored for WebM outputs.

**This is an advanced setting.**

Manually setting this field can have the following effects:

- More reference frames can increase video compression and quality.
- Fewer reference frames can accelerate encoding and also reduce decoding effort on the user's device.

Supported values:

- `-1`: automatic (default)
- `1-6`: manual reference frame count

<a id="bf"></a>

### bfGOP B-Frames

`bf=<int>`

Sets the number of B-frames between reference frames (P-frames and I-frames).

**This is an advanced setting.**

Manually setting this field can have the following effects:

- More B-frames can increase video compression and quality.
- Fewer B-frames can accelerate encoding and also reduce decoding effort on the user's device.

Supported values:

- `-1`: automatic (default)
- `0-7`: manual B-frame count

<a id="sd"></a>

### sdGOP Scene Detection

`sd=<bool>`

Inserts I-frames on scene changes. I-frames contain full frame information, so generally enhance video quality when inserted at scene changes.

**This is an advanced setting.**

Manually setting this field can have the following effects:

- If `true` (default) then video quality is improved for most video types, although the video's file size may be larger.
- If `false` then video quality may improve for certain video types while file size should also be lower.

Default: true

<a id="audio-normalization-api"></a>

## Audio Normalization API

Use the Audio Normalization API to control the volume of your video.

[Remove the sound](https://www.bytescale.com/docs/video-processing-api/mute.md)

<a id="an"></a>

### anAudio Normalization

`an=true`

Normalizes the volume (perceived loudness) of the audio. Alias for `an=itu-1770-4` (recommended audio normalization algorithm for most use cases).

`an=falseDefault`

Disables audio normalization.

`an=itu-1770-1`

Enables audio normalization, measuring the perceived loudness as the **ungated average** across the entire track in compliance with ATSC A/85.

Suitable for short-form content.

Supports up to 5.1 audio channels.

`an=itu-1770-2`

Enables audio normalization, measuring the perceived loudness as the **gated average** across the entire track, excluding very quiet sections below the gating threshold, in compliance with EBU R128.

Supports up to 5.1 audio channels.

`an=itu-1770-3`

Enables audio normalization, measuring the perceived loudness as the **gated average** using the 1770-2 algorithm, but with an **updated true-peak calculation** for improved peak accuracy.

Supports up to 5.1 audio channels.

`an=itu-1770-4`

Enables audio normalization, measuring the perceived loudness as the **gated average** using the 1770-3 algorithm, with support for **higher channel counts**.

**Recommended audio normalization algorithm for most use cases** (`an=true` is an alias for `an=itu-1770-4`).

<a id="ant"></a>

### antAudio Normalization Target

`ant=<number>`

Sets the target loudness (perceived loudness) for the output.

Value is expressed in LKFS (Loudness, K-weighted, relative to Full Scale), which is the same as LUFS. Unlike dBFS, which measures peak signal strength, LKFS reflects perceived loudness.

Value must be between -59 and 0.

Default value is -23. When `an=itu-1770-1` is selected, the default changes to -24.

<a id="ang"></a>

### angAudio Normalization Gate

`ang=<number>`

Sets the minimum signal level (in dBFS) that audio must exceed for normalization to take effect.

Segments above this level are adjusted toward the target loudness (as defined by the `ant` parameter), while quieter segments are left unaltered.

Value must be between -70 and 0.

Default value is -70.

<a id="anp"></a>

### anpAudio Normalization Peak

`anp=<number>`

Sets the maximum signal level (in dBFS) for the output.

Applies a true-peak limiter that automatically reduces gain when audio levels approach this level, preventing digital clipping and preserving the waveform's shape.

Value must be between -8 and 0.

Default value is 0.

<a id="video-resizing-api"></a>

## Video Resizing API

Use the Video Resizing API to resize videos to a different size.

[Crop for phones](https://www.bytescale.com/docs/video-processing-api/crop.md)

<a id="w"></a>

### wWidth

`w=<int>``w=<number>pc`

Width to resize the video to, to scale it to the size (dimensions, or resolution) you need.

Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the oriented source video’s width.

<a id="wp"></a>

### wpWidth (Portrait)

`wp=<int>``wp=<number>pc`

Width override parameter for portrait videos.

If specified, allows you to use `w` for landscape videos and `wp` for portrait videos.

If not specified, then `w` will be used for all videos. Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the oriented source video’s width.

<a id="h"></a>

### hHeight

`h=<int>``h=<number>pc`

Height to resize the video to, to scale it to the size (dimensions, or resolution) you need.

For landscape videos, use `720` for 720p, `1080` for 1080p (Full HD) or `2160` for 4K.

Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the oriented source video’s height.

<a id="hp"></a>

### hpHeight (Portrait)

`hp=<int>``hp=<number>pc`

Height override parameter for portrait videos.

If specified, allows you to use `h` for landscape videos and `hp` for portrait videos.

If not specified, then `h` will be used for all videos. Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the oriented source video’s height.

<a id="sh"></a>

### shSharpness

`sh=<int>`

Sets the video sharpness to use when resizing the video:

- `0` is the softest.
- `100` is the sharpest.

Default: 50

<a id="fit"></a>

### fit

`fit=crop`

Resizes the video to the given dimensions (see: `w` and `h`), like `object-fit: cover` in CSS.

The resulting video may be cropped in one dimension to preserve the aspect ratio of the original video.

The cropped edges are determined by the `crop` parameter.

- Resulting video size: `= w x h`
- Aspect ratio preserved: **yes**
- Cropping: **yes**

`fit=enlarge`

Enlarges (upscales) the video to the given dimensions (see: `w` and `h`) but won't shrink videos that already exceed the dimensions.

If enlargement occurs, the video will be enlarged until at least one dimension is equal to the given dimensions, while the other dimension will be ≤ the given dimensions.

- Resulting video size: `≥ w | ≥ h`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=enlarge-cover`

Enlarges (upscales) the video to the given dimensions (see: `w` and `h`) but won't shrink videos that already exceed the dimensions.

If enlargement occurs, the resulting video's dimensions will be ≥ the given dimensions.

- Resulting video size: `≥ w & ≥ h`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=height`

Resizes the video to the given height (see: `h`).

Width will be automatically set to preserve the aspect ratio of the original video.

- Resulting video size: `= h`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=max`

Resizes the video to the given dimensions (see: `w` and `h`), like `object-fit: contain` in CSS.

The resulting video may be smaller in one dimension, while the other will match the given dimensions exactly.

- Resulting video size: `(≤ w & = h) | (= w & ≤ h)`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=min`

Resizes the video to the given dimensions (see: `w` and `h`).

The resulting video may be larger in one dimension, while the other will match the given dimensions exactly.

- Resulting video size: `(≥ w & = h) | (= w & ≥ h)`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=shrink`

Shrinks (downscales) the video to the given dimensions (see: `w` and `h`) but won't enlarge videos that are already below the dimensions.

If shrinking occurs, the resulting video's dimensions will be ≤ the given dimensions.

- Resulting video size: `≤ w & ≤ h`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=shrink-cover`

Shrinks (downscales) the video to the given dimensions (see: `w` and `h`) but won't enlarge videos that are already below the dimensions.

If shrinking occurs, the video will be shrunk until at least one dimension is equal to the given dimensions, while the other dimension will be ≥ the given dimensions.

- Resulting video size: `≤ w | ≤ h`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=stretch`

Resizes the video to the given dimensions, stretching to fit if required (see: `w` and `h`).

- Resulting video size: `= w x h`
- Aspect ratio preserved: **no**
- Cropping: **no**

`fit=width`

Resizes the video to the given width (see: `w`).

Height will be automatically set to preserve the aspect ratio of the original video.

- Resulting video size: `= w`
- Aspect ratio preserved: **yes**
- Cropping: **no**

<a id="crop"></a>

### crop

`crop=bottom`

Automatically crops to the bottom of the video.

The crop is performed by removing pixels evenly from the left and right of the video, or from the top of the video, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

`crop=bottom-left`

Automatically crops to the bottom-left corner of the video.

The crop is performed by removing pixels from the top or right of the video, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

`crop=bottom-right`

Automatically crops to the bottom-right corner of the video.

The crop is performed by removing pixels from the top or left of the video, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

`crop=center`

Automatically crops to the center of the video.

The crop is performed by removing pixels evenly from both sides of one axis, while leaving the other axis uncropped.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

`crop=left`

Automatically crops to the left of the video.

The crop is performed by removing pixels evenly from the top and bottom of the video, or from the right of the video, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

`crop=right`

Automatically crops to the right of the video.

The crop is performed by removing pixels evenly from the top and bottom of the video, or from the left of the video, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

`crop=top`

Automatically crops to the top of the video.

The crop is performed by removing pixels evenly from the left and right of the video, or from the bottom of the video, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

`crop=top-left`

Automatically crops to the top-left corner of the video.

The crop is performed by removing pixels from the bottom or right of the video, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

`crop=top-right`

Automatically crops to the top-right corner of the video.

The crop is performed by removing pixels from the bottom or left of the video, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

<a id="video-trimming-api"></a>

## Video Trimming API

Use the Video Trimming API to remove footage from the start and/or end of a video.

[Cut a clip](https://www.bytescale.com/docs/video-processing-api/trim.md)

<a id="ts"></a>

### tsTrim Start

`ts=<number>`

Trims (cuts) the start of the video: starts it at the specified time in the input video, in seconds, and removes all frames before that point. Use `ts` and `te` together to clip the video to a shorter duration.

If `s` exceeds the length of the video, then an error will be returned.

Supports numbers between `0 - 86399` with up to two decimal places. To provide frame accuracy for video inputs, decimals will be interpreted as frame numbers, not milliseconds.

<a id="te"></a>

### teTrim End

`te=<number>`

Trims (cuts) the end of the video: ends it at the specified time in the input video, in seconds, and removes all frames after that point. Use `ts` and `te` together to clip the video to a shorter duration.

If `te` exceeds the length of the video, then no error will be returned, and the parameter effectively does nothing.

If `tm=after-repeat` then `te` specifies the end position for the final clip of the repeated group (as opposed to the end position for the combined sequence of clips).

Supports numbers between `0 - 86399` with up to two decimal places. To provide frame accuracy for video inputs, decimals will be interpreted as frame numbers, not milliseconds.

<a id="tm"></a>

### tmTrim Mode

`tm=after-repeat`

Applies the trim specified by `ts` and/or `te` after the `rp` parameter is applied.

`tm=before-repeatDefault`

Applies the trim specified by `ts` and/or `te` before the `rp` parameter is applied.

<a id="video-concatenation-api"></a>

## Video Concatenation API

Use the Video Concatenation API to append additional videos to the primary video's timeline.

[Join two videos](https://www.bytescale.com/docs/video-processing-api/join.md)

<a id="rp"></a>

### rpRepeat

`rp=<int>`

Repeats (loops) the video: sets the number of times to play it.

If this parameter appears after a `video` parameter, then it will repeat the appended video file only.

If this parameter appears before any `video` parameters, then it will repeat the primary video file only.

Default: 1

<a id="video-timecode-api"></a>

## Video Timecode API

Use the Video Timecode API to add a burnt-in timecode (BITC) to every frame in the video.

<a id="tc"></a>

### tcTimecode Enabled

`tc=falseDefault`

Disables the timecode overlay.

`tc=true`

Enables the timecode overlay, which shows a timestamp on every frame of the video.

**Professional pricing applies (see video pricing).**

<a id="tcs"></a>

### tcsTimecode Size

`tcs=lg`

Use an 48-point font size for the timecode overlay.

`tcs=md`

Use an 32-point font size for the timecode overlay.

`tcs=sm`

Use an 16-point font size for the timecode overlay.

`tcs=xs`

Use an 10-point font size for the timecode overlay.

<a id="tct"></a>

### tctTimecode Text Prefix

`tct=<string>`

Text prefix to add to the timecode overlay.

<a id="tcp"></a>

### tcpTimecode Position

`tcp=bottom`

Positions the timecode overlay to the bottom-center of the frame.

`tcp=bottom-left`

Positions the timecode overlay to the bottom-left of the frame.

`tcp=bottom-right`

Positions the timecode overlay to the bottom-right of the frame.

`tcp=center`

Positions the timecode overlay to the center of the frame.

`tcp=left`

Positions the timecode overlay to the left of the frame.

`tcp=right`

Positions the timecode overlay to the right of the frame.

`tcp=top`

Positions the timecode overlay to the top-center of the frame.

`tcp=top-left`

Positions the timecode overlay to the top-left of the frame.

`tcp=top-right`

Positions the timecode overlay to the top-right of the frame.

<a id="misc"></a>

## Miscellaneous Parameters

<a id="append"></a>

### append

`append=<string>`

Appends the content from another media file (video or audio file) to the output, to join (concatenate, merge or combine) files.

You can specify this parameter multiple times to append multiple media files.

If you specify `append` multiple times, then the media files will be concatenated in the order of the querystring parameters, with the primary input video (specified on the URL's file path) appearing first.

To use: specify the "file path" attribute of another media file as the query parameter's value.
