> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="video-thumbnail-api"></a>

## Video Thumbnail API

Use the Video Thumbnail API to generate video thumbnails (aka video poster images) from a [supported video file type](https://www.bytescale.com/docs/image-processing-api.md#supported-video-inputs).

<a id="t"></a>

### tTime

`t=auto`

Gets a video thumbnail towards the start of the video, for example to use as its poster image.

When `batch=true` then `t=auto` will be interpreted as `t=0`.

Default: t=auto

`t=<number>`

Gets a video thumbnail (a still frame, like a screenshot) from a specific time in the video. Set the timestamp in seconds.

If `t` exceeds the length of the video, then a JSON error will be returned with a `400` status code.

Supports numbers between `0 - 86399` with up to two decimal places. To provide frame accuracy for video inputs, decimals will be interpreted as frame numbers, not milliseconds.

**Important:** thumbnails take considerably longer to generate further into the video compared to at the start, for some video formats.

Default: t=auto

<a id="batch"></a>

### batchBatch Mode

`batch=false`

Generates a single video thumbnail.

The HTTP response body will be the generated video thumbnail image.

**Pricing for video thumbnail requests (non-batch mode):**

Your CPU quota will have the maximum of the following values deducted from it:

- The time the request takes to process (see the `x-cpu-on-cache-miss` HTTP response header)
- 10 seconds

Default: batch=false

`batch=true`

Generates multiple video thumbnails from one video, up to 10.

The HTTP response body will be a JSON document containing artifact paths to the thumbnails.

Thumbnails can be accessed via the `artifact` parameter, e.g. `?batch=true&artifact=/01`

**Pricing for video thumbnail requests (batch mode):**

Your CPU quota will have the maximum of the following values deducted from it:

- The time the request takes to process (see the `x-cpu-on-cache-miss` HTTP response header)
- The seconds of video covered by the generated thumbnails (see the `duration` parameter)
- 10 seconds

Default: batch=false

<a id="duration"></a>

### duration

`duration=<number>`

Specifies the duration the thumbnails should cover in seconds. (Only applicable when `batch=true`.)

Supports numbers between `1 - 86399` with up to two decimal places. To provide frame accuracy for video inputs, decimals will be interpreted as frame numbers, not milliseconds.

If `t + duration` exceeds the length of the video while `t` is less than the length of the video, then thumbnails will be generated for the section of video that exists, and the duration of that section will be used in the billing calculations as opposed to the `duration` parameter.

Default: duration=5

<a id="fps"></a>

### fpsFrames Per Second

`fps=<number>`

For animated GIF or WebP input and GIF or WebP output, caps the output frame rate while preserving playback duration. For example, `f=webp&fps=10` samples the source ten times per second and keeps only distinct sampled frames. If only one frame is sampled, the result can be a still image. Without a binding `max-frames` limit, the original timing is used if sampling exceeds processing limits or the encoder cannot represent a sampled frame's duration.

For video inputs in batch mode, sets the number of thumbnails per second. For example, `fps=0.5` creates a thumbnail every two seconds. The video thumbnail default is `1`.

Accepts values between `0.0001` and `120` inclusive. Omitting both `fps` and `max-frames` preserves the source animation timing.
