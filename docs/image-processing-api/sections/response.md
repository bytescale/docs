> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## HTTP Response

The HTTP response body will be the processed image, a JSON object when using the [Image Analysis API](https://www.bytescale.com/docs/image-processing-api/sections/image-analysis-api.md) or [Image Metadata API](https://www.bytescale.com/docs/image-processing-api/sections/image-metadata-api.md), or a [JSON error response](https://www.bytescale.com/docs/types/ErrorResponse.md).

[Images](https://www.bytescale.com/docs/image-processing-api/sections/supported-file-types.md) take ~600ms to process (to a resize a 10MB JPEG from 4000×3000 to 800×600).

[Documents](https://www.bytescale.com/docs/image-processing-api/sections/supported-file-types.md) take ~300ms to process (to generate a thumbnail from a 5MB A4 PDF with edge-to-edge graphics).

[Videos](https://www.bytescale.com/docs/image-processing-api/sections/supported-file-types.md) take ~5 seconds to process (to generate a thumbnail from a 1.5GB MP4 video at 1920×1080).

> Caching benefits users with \< 100ms latency for subsequent requests. See: [edge caching](https://www.bytescale.com/docs/cdn.md) and [permanent caching](https://www.bytescale.com/docs/cdn/permanent-cache.md).
