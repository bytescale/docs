> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Video Thumbnail API

Use the Video Thumbnail API to generate video thumbnails (aka video poster images) from a [supported video file type](https://www.bytescale.com/docs/image-processing-api/sections/supported-file-types.md).

### Time t

#### `t=auto`

Chooses a thumbnail automatically near the start of the video. With `batch=true`, explicit `t=auto` uses the automatic capture window. Omitting `t` in batch mode starts at the beginning and uses `duration`.

#### `t=<number>`

Gets a thumbnail from a specific time in the video (in seconds).

If `t` exceeds the length of the video, then a JSON error will be returned with a `400` status code.

Supports numbers between `0 - 86399` with up to two decimal places. To provide frame accuracy for video inputs, decimals will be interpreted as frame numbers, not milliseconds.

**Important:** thumbnails take considerably longer to generate further into the video compared to at the start, for some video formats.

When `t` is omitted, single-thumbnail requests choose a position automatically and batch requests start at the beginning.

### Batch Mode batch

#### `batch=false`

Generates a single video thumbnail.

The HTTP response body will be the generated video thumbnail image.

**Pricing for video thumbnail requests (non-batch mode):**

Your CPU quota will have the maximum of the following values deducted from it:

- The time the request takes to process (see the `x-cpu-on-cache-miss` HTTP response header)

- 10 seconds

*Default:* `batch=false`

#### `batch=true`

Generates up to 10 video thumbnails.

The HTTP response body will be a JSON document containing artifact paths to the thumbnails.

Thumbnails can be accessed via the `artifact` parameter, e.g. `?batch=true&artifact=/01`

**Pricing for video thumbnail requests (batch mode):**

Your CPU quota will have the maximum of the following values deducted from it:

- The time the request takes to process (see the `x-cpu-on-cache-miss` HTTP response header)

- The seconds of video covered by the generated thumbnails (see the `duration` parameter)

- 10 seconds

*Default:* `batch=false`

### Duration duration

#### `duration=<number>`

Specifies the duration the thumbnails should cover in seconds. (Only applicable when `batch=true`.)

Supports numbers between `1 - 86399` with up to two decimal places. To provide frame accuracy for video inputs, decimals will be interpreted as frame numbers, not milliseconds.

If `t + duration` exceeds the length of the video while `t` is less than the length of the video, then thumbnails will be generated for the section of video that exists, and the duration of that section will be used in the billing calculations as opposed to the `duration` parameter.

*Default:* `duration=5`

### Frames Per Second fps

#### `fps=<number>`

Specifies the number of thumbnails to generate per second of the `duration` parameter. (Only applicable when `batch=true`.)

Supports numbers between `0.0001 - 120` with up to four decimal places, for example: `fps=0.5` creates a thumbnail every 2 seconds.

*Default:* `fps=1`
