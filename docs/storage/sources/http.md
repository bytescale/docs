> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/storage/sources/http

# External HTTP URLs

Optimize your site's existing images, videos, and audio with Bytescale by adding your site's base URL as a file source.

## Benefits

Process files hosted elsewhere.

Optimize [images](https://www.bytescale.com/docs/image-processing-api#image-optimization-api) and [videos](https://www.bytescale.com/docs/video-processing-api.md) to reduce page load times.

Benefit from [edge caching](https://www.bytescale.com/docs/cdn/edge-cache.md) and [permanent caching](https://www.bytescale.com/docs/cdn/permanent-cache.md).

> Learn about: [Edge Caching](https://www.bytescale.com/docs/cdn/edge-cache.md), [Permanent Caching](https://www.bytescale.com/docs/cdn/permanent-cache.md), and [Image Optimization](https://www.bytescale.com/docs/image-processing-api#image-optimization-api) to reduce page load times.

## Limitations

Requests to transform files from external HTTP URLs may incur additional latency due to internal download operations:

- Video and audio transformations **incur ~1 second of extra latency** per 75MB of input file size when using external HTTP URLs.\*
- Image transformations **incur no extra latency**: the performance is the same as using [Bytescale's Built-in Storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

> \*
>
> Applies to the first request only: once the result is [cached](https://www.bytescale.com/docs/cdn/permanent-cache.md) all subsequent requests to the same URL will return near-instantly.

## Instructions

Bytescale supports two options for processing externally-hosted files:

### With a base URL (recommended)

To process files from a fixed base URL:

1. Create a folder in the [Bytescale Dashboard](https://www.bytescale.com/dashboard).
2. Edit the folder's settings.
3. Click on "Storage Settings".
4. Change "Storage Type" to "External HTTP URL".
5. For "Use a Base URL" select **"Yes"**
6. Enter the base URL to fetch files from.
7. Click on "Save Changes". (Don't forget this step before continuing!)
8. **Try it out:**

   1. Copy the "Bytescale URL (Example)" from the UI.
   2. Replace "example.jpg" with a relative path you want to fetch from the underlying URL.
   3. To process the file, try using the [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md).

### Without a base URL

To process files from any URL at runtime:

1. Create a folder in the [Bytescale Dashboard](https://www.bytescale.com/dashboard).
2. Edit the folder's settings.
3. Click on "Storage Settings".
4. Change "Storage Type" to "External HTTP URL".
5. For "Use a Base URL" select **"No"**
6. Click on "Save Changes". (Don't forget this step before continuing!)
7. **Try it out:**

   1. Copy the "Bytescale URL (Example)" from the UI.
   2. Replace "https://assets.bytescale.com/example.jpg" with a URL you want to fetch.
   3. To process the file, try using the [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md).

For reference, the "Storage Settings" section of the "Folder Settings" page is shown below:

![Configuring an AWS S3 bucket](https://assets.bytescale.com/website/285e8b02a9be9ac4f526c8feb88bfe6a.webp)

## Next steps

These pages may also be helpful:

[Image Processing API Read the docs](https://www.bytescale.com/docs/image-processing-api.md)

[Video Processing API Read the docs](https://www.bytescale.com/docs/video-processing-api.md)

[Audio Processing API Read the docs](https://www.bytescale.com/docs/audio-processing-api.md)
