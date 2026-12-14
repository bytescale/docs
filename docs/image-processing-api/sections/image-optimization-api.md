> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Image Optimization API

Use the Image Optimization API to reduce the file size of your images.

### Reducing your image file sizes

To reduce your image's file size:

- Set `w` and `h` as low as possible.
- Use: `fit=shrink` or `fit=shrink-cover` to prevent image enlargement.
- Use: `c=100` for high image compression.
- Use: `q=70`
- Use: `f=webp` or `f=avif`

  - These formats generally produce smaller files than `f=jpg`.
  - When using `f=webp`, use `f2=jpg` or `f2=png` to fallback onto JPG or PNG for [images larger than 16383×16383](https://developers.google.com/speed/webp/faq#what_is_the_maximum_size_a_webp_image_can_be).

### Reducing your processing time

To reduce processing time:

- Set `w` and `h` as low as possible (processing time increases linearly with the image's output dimensions).
- Use: `fit=shrink` or `fit=shrink-cover` to prevent image enlargement.
- Use: `c=1` for fast image compression if using `f=gif`, `f=png` or `f=webp`.
- Use: `q=70`

### Measuring processing time

To measure the processing time of each HTTP request:

- The `x-cpu-on-cache-miss` HTTP response header tells you how many processing milliseconds you were billed when the image was processed.
- If either of these HTTP response headers are present, then no image processing occurred:

  - `x-cache: Hit`
  - `x-cache-perma: Hit`

### Further performance optimizations

To boost image download performance even further:

**1**

Ensure your [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) is enabled: this will eliminate re-processing delays for subsequent requests to the same URL.

**2**

Consider using Bytescale's [Extended Coverage CDN](https://www.bytescale.com/docs/cdn/edge-cache.md) for lower-latency downloads from the Asia Pacific & Africa.

### Output Format f

#### `f=avif`

Converts the image to AVIF.

#### `f=gif`

Converts the image to GIF.

#### `f=jpeg`

Converts the image to JPEG.

#### `f=jpg`

Alias for `f=jpeg`.

#### `f=png`

Converts the image to PNG.

#### `f=webp`

Converts the image to WebP.

#### `f=blurhash`

Converts the image to a BlurHash.

BlurHashes are short strings (6-166 chars long) that can be rendered as blurred image placeholders.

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

#### `f=meta`

Returns metadata for the **input image** as a JSON object.

Includes: dimensions, rotation, mirroring, color profile, keywords, GPS coordinates, etc.

See the Image Metadata API docs for more information.

#### `f=meta-out`

Returns metadata for the **output image** as a JSON object.

Includes: dimensions, rotation, mirroring, color profile, etc.

See the Image Metadata API docs for more information.

### Output Format Fallback f2

#### `f2=avif`

Converts the image to AVIF when `f` cannot be used (e.g. due to the 16383×16383 output limit for WebP).

#### `f2=gif`

Converts the image to GIF when `f` cannot be used (e.g. due to the 16383×16383 output limit for WebP).

#### `f2=jpeg`

Converts the image to JPEG when `f` cannot be used (e.g. due to the 16383×16383 output limit for WebP).

#### `f2=jpg`

Alias for `f2=jpeg`.

#### `f2=png`

Converts the image to PNG when `f` cannot be used (e.g. due to the 16383×16383 output limit for WebP).

#### `f2=webp`

Converts the image to WebP when `f` cannot be used.

### Quality q

#### `q=<int>`

Sets the quality of the image, allowing you to optimize your images for the web.

- `1` = lowest image quality (smaller file size).

- `100` = highest image quality (larger file size).

### Compression c

#### `c=<int>`

Controls how much processing time may be spent reducing the resulting image's file size at the selected quality.

- `1` = lowest compression, shortest processing time, but largest file size.

- `100` = highest compression, longest processing time, and smallest file size.

Only applies to: `f=gif`, `f=png` and `f=webp`.

*Default:* `60`

### Lossless l

#### `l=<bool>`

Enables lossless output for formats that support it (PNG, WebP, and AVIF).

When set to `true`, the `q` parameter is ignored. The `c` parameter still applies to PNG and WebP outputs.

*Default:* `false`
