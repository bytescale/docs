> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/storage/sources/http

# External HTTP URLs

Optimize your site's existing images, videos, and audio with Bytescale by adding your site's base URL as a file source.

<a id="benefits"></a>

## Benefits

Process files hosted elsewhere.

Optimize [images](https://www.bytescale.com/docs/image-processing-api/reference.md#image-optimization-api) and [videos](https://www.bytescale.com/docs/video-processing-api.md) to reduce page load times.

Benefit from [edge caching](https://www.bytescale.com/docs/cdn/edge-cache.md) and [permanent caching](https://www.bytescale.com/docs/cdn/permanent-cache.md).

> Learn about: [Edge Caching](https://www.bytescale.com/docs/cdn/edge-cache.md), [Permanent Caching](https://www.bytescale.com/docs/cdn/permanent-cache.md), and [Image Optimization](https://www.bytescale.com/docs/image-processing-api/reference.md#image-optimization-api) to reduce page load times.

<a id="limitations"></a>

## Limitations

Transformations from external HTTP URLs can take longer when Bytescale needs to fetch the source file.

- **Image transformations can be much faster with built-in storage.** Bytescale fetches source images more quickly from [its built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md). The difference is greatest when the external origin is far from Bytescale's image processing region.\*
- Video and audio transformations **incur at least 1 second of extra latency** per 75MB of input file size when using external HTTP URLs (subject to latency between the external data store and Bytescale's infrastructure).\*

> \*
>
> This extra latency applies when Bytescale needs to generate a transformation. A [cached result](https://www.bytescale.com/docs/cdn/permanent-cache.md) can be served without fetching the source file again.

<a id="get-started"></a>

## Instructions

Bytescale supports two options for processing externally-hosted files:

<a id="closed-proxy"></a>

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

<a id="open-proxy"></a>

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

<a id="next-steps"></a>

## Next steps

These pages may also be helpful:

[Image API Read the docs](https://www.bytescale.com/docs/image-processing-api.md)

[Video API Read the docs](https://www.bytescale.com/docs/video-processing-api.md)

[Audio API Read the docs](https://www.bytescale.com/docs/audio-processing-api.md)
