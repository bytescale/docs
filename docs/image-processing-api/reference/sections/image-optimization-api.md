> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="image-optimization-api"></a>

## Image Optimization API

Use the Image Optimization API to reduce the file size of your images.

For GIF or WebP animations delivered as GIF or WebP, use [max-frames](https://www.bytescale.com/docs/image-processing-api/reference/sections/image-optimization-api.md#max-frames) to cap the total frames or [fps](https://www.bytescale.com/docs/image-processing-api/reference/sections/video-thumbnail-api.md) to cap the frame rate. A binding frame cap returns an error if processing limits or output timing prevent preserving playback duration. Without a binding frame cap, the API may keep the original timing when it cannot apply the requested FPS.

<a id="reducing-your-image-file-sizes"></a>

### Reducing your image file sizes

To reduce your image's file size:

- Set `w` and `h` as low as possible.
- Use: `fit=shrink` or `fit=shrink-cover` to prevent image enlargement.
- Use: `c=100` for high image compression.
- Use: `q=70`
- Use: `f=webp` or `f=avif`

  - Without `f`, an image keeps its input format: a JPEG stays a JPEG. Input formats that cannot be output, such as SVG, become JPG.
  - These formats generally produce smaller files than `f=jpg`.
  - When using `f=webp`, use `f2=jpg` or `f2=png` to fallback onto JPG or PNG for [images larger than 16383×16383](https://developers.google.com/speed/webp/faq#what_is_the_maximum_size_a_webp_image_can_be).

<a id="reducing-your-processing-time"></a>

### Reducing your processing time

To reduce processing time:

- Set `w` and `h` as low as possible (processing time increases linearly with the image's output dimensions).
- Use: `fit=shrink` or `fit=shrink-cover` to prevent image enlargement.
- Use: `c=1` for fast image compression if using `f=gif`, `f=png` or `f=webp`.
- Use: `q=70`

<a id="measuring-processing-time"></a>

### Measuring processing time

To measure the processing time of each HTTP request:

- The `x-cpu-on-cache-miss` HTTP response header tells you how many processing milliseconds you were billed when the image was processed.
- If either of these HTTP response headers are present, then no image processing occurred:

  - `x-cache: Hit`
  - `x-cache-perma: Hit`

<a id="further-performance-optimizations"></a>

### Further performance optimizations

To boost image download performance even further:

**1**

Ensure your [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) is enabled: this will eliminate re-processing delays for subsequent requests to the same URL.

**2**

Consider using Bytescale's [Extended Coverage CDN](https://www.bytescale.com/docs/cdn/edge-cache.md) for lower-latency downloads from the Asia Pacific & Africa.

[Make it smaller](https://www.bytescale.com/docs/image-processing-api/optimize.md)

<a id="f"></a>

### fOutput Format

`f=avif`

Converts the image to AVIF.

`f=gif`

Converts the image to GIF.

`f=jpeg`

Converts the image to JPEG.

`f=jpg`

Alias for `f=jpeg`.

`f=jp2`

Converts the image to JPEG 2000 (JP2), including transparency. Use a numeric `q` to set lossy quality or `l=true` for lossless output.

`f=png`

Converts the image to PNG.

`f=png32`

Converts the image to PNG with 8 bits per RGB and alpha channel, including for fully opaque images.

`f=tiff`

Converts the image to lossless TIFF, including transparency. For multi-page images, encodes up to 100 pages or 100 million pixels by default, whichever comes first, and always the first page. Use `page` and `page-count` to select a different range. PDF input defaults to the first page.

`f=webp`

Converts the image to WebP.

`f=blurhash`

Converts the image to a BlurHash.

BlurHashes are short strings (6-166 chars long) that can be rendered as blurred image placeholders (LQIPs).

BlurHashes are designed to be stored in your database.

**To render an image from a BlurHash:**

- You must use a BlurHash decoder (to convert a BlurHash to an image data URI).
- You can decode BlurHashes either client-side or server-side (using a BlurHash decoder library).
- You **should** use client-side decoding if your client-side code will be running at the time your blurred image needs to be displayed. This is the fastest way to show blurred images to your users, and uses the least amount of network resources. If your client-side code will not be running at the time you need to display blurred images (e.g. on initial page load for an HTML/JS webpage) then you can decode an initial set of images server-side, and send their data URIs back to the client in the initial page response.
- You **should not** store decoded BlurHashes in your database: decoded BlurHashes are simply images, so can be quite large (e.g. ~20KB) compared to a BlurHash (~20B). Doing so would largely undo the benefits of using BlurHashes (i.e. you could use the `blur` param instead, and save the result as a data URI to your database).

**Setting BlurHash quality:**

- The `q` parameter sets the number of color points used in the BlurHash.
- Color points define the number of points in the blurred image that color radiates from.
- Color points set by the `q` parameter are apportioned on the X and Y axis relative to the input image's aspect ratio. For example, when setting `q=12` for an input image of 800x600, the resulting BlurHash will contain 4x3 color points.
- Default is `q=12` (this typically gives great results).
- Increasing the `q` parameter increases the size of the BlurHash.
- Increasing the `q` parameter does not necessarily increase the aesthetic of the BlurHash.

BlurHashes are base-83 strings that are safe for use in JSON and HTML (without requiring escaping).

`f=meta`

Returns metadata for the **input image** as a JSON object.

Includes: dimensions, rotation, mirroring, color profile, keywords, GPS coordinates, etc.

See the Image Metadata API docs for more information.

`f=meta-out`

Returns metadata for the **output image** as a JSON object.

Includes: dimensions, rotation, mirroring, color profile, etc.

See the Image Metadata API docs for more information.

<a id="f2"></a>

### f2Output Format Fallback

`f2=avif`

Converts the image to AVIF when `f` cannot be used (e.g. due to the 16383×16383 output limit for WebP).

`f2=gif`

Converts the image to GIF when `f` cannot be used (e.g. due to the 16383×16383 output limit for WebP).

`f2=jpeg`

Converts the image to JPEG when `f` cannot be used (e.g. due to the 16383×16383 output limit for WebP).

`f2=jpg`

Alias for `f2=jpeg`.

`f2=png`

Converts the image to PNG when `f` cannot be used (e.g. due to the 16383×16383 output limit for WebP).

`f2=webp`

Converts the image to WebP when `f` cannot be used.

<a id="q"></a>

### qQuality

`q=auto``q=best``q=eco``q=good``q=low``q=<int>`

Sets the quality of the image, allowing you to optimize your images for the web by reducing their file size.

- `1` = lowest image quality (smaller file size).
- `100` = highest image quality (larger file size).

For automatic quality, use `auto` (the same as `good`), `best`, `good`, `eco`, or `low`. Static, lossy sRGB AVIF, JPEG, and WebP outputs with the default ICC setting are eligible for scoring when both dimensions are at least 8 pixels and the output is at most 1 million pixels. Scoring happens after all edits. If the initial quality is too low, the API encodes once more at a higher quality. Starting and retry values depend on the output format. Other image formats with a quality setting use a fixed value for each preset.

<a id="c"></a>

### cCompression

`c=<int>`

Controls how much processing time may be spent reducing the resulting image's file size at the selected quality.

- `1` = lowest compression, shortest processing time, but largest file size.
- `100` = highest compression, longest processing time, and smallest file size.

Only applies to: `f=gif`, `f=png`, `f=png32` and `f=webp`.

Default: 60

<a id="progressive"></a>

### progressive

`progressive=false``progressive=jpeg``progressive=true`

Set to `true` for progressive JPEG or interlaced PNG and GIF output. Use `jpeg` to apply the setting to JPEG only. Omit this parameter or set it to `false` to use the default encoding. The setting does not change the output format.

<a id="max-frames"></a>

### max-framesMaximum Frames

`max-frames=<int>`

Accepts a positive whole number written in decimal digits. Caps the total frames when converting an animated GIF or WebP to GIF or WebP. The API selects a frame rate from the playback duration. For example, `f=webp&max-frames=100` returns at most 100 frames. A limit at or above the selected source frame count leaves the frame rate unchanged. When the limit applies and you also specify `fps`, the lower effective rate applies. A single retained frame produces a still image. If the limit applies and the API cannot meet it within its processing budget or preserve the timing of the retained animation, it returns an error.

<a id="frame-delay"></a>

### frame-delay

`frame-delay=<int>`

Sets the duration of each output frame in milliseconds, which controls the speed of the animation, for animated GIF and WebP. GIF rounds to 10 ms. WebP decoders can display very short durations at a slower rate. The setting applies after frame selection and sampling.

<a id="loop"></a>

### loopAnimation Loop

`loop=infinite`

Repeats the animation indefinitely.

`loop=<int>`

Sets the number of extra plays of a GIF or WebP animation. Use 0 to play once. Omit this setting to preserve the source loop count.

<a id="l"></a>

### lLossless

`l=<bool>`

Enables lossless output for formats that support it (PNG, WebP, AVIF, and JPEG 2000).

When set to `true`, the `q` parameter is ignored. The `c` parameter still applies to PNG and WebP outputs. TIFF and 32-bit PNG output are always lossless, regardless of this setting.

Default: false
