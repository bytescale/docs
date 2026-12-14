> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Miscellaneous Parameters

### Alpha Color (Deprecated) ac

#### `ac=<string>`

**Deprecated:** please use `bg` instead.

### Async async

#### `async=<bool>`

Runs the transformation as an asynchronous transformation, which extends the transformation timeout from `55` seconds to `400` seconds.

When `async=true` the result will be a JSON payload of type [`JobSummary`](https://www.bytescale.com/docs/types/JobSummary.md): the `status` field will change to `Succeeded` once the transformation completes, at which point the `summary` field will contain a URL to the transformed image (i.e. the "artifact").

If you prefer, when using GET requests, you can initiate asynchronous transformations by requesting the artifact URL directly (the artifact path is the same for all transformations). A 404 status code will be returned initially along with a [`JobSummary`](https://www.bytescale.com/docs/types/JobSummary.md) response. A 200 status code will be returned when the transformation succeeds, with the image as the HTTP response.

**Tip:** make sure `w` and/or `h` are present on the URL. If they are not, then you may experience timeouts for extremely large images.

### Flush flush

#### `flush=true`

Completes all preceding transformation steps before applying subsequent parameters.

Use this when later effects should apply to the completed result of earlier steps.

**Example:**

Use `blur=10&flush=true&rotate=45` to blur the image before rotating it by 45°. The image remains blurred, while the edges created by the rotation stay sharp. Without `flush=true`, the rotation edges may also be blurred.

### Input File Type input

#### `input=auto`

Automatically detect the input file type based on its file extension (default).

#### `input=image`

Always treat the input file as an image or document.

#### `input=video`

Always treat the input file as a video.
