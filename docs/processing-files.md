> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/processing-files

# Get Started

Bytescale simplifies file uploading, file processing, content optimization, and content delivery.

- [Upload Widget](https://www.bytescale.com/docs.md)
- [Upload with JS SDK](https://www.bytescale.com/docs/uploading-with-javascript.md)
- [Upload with cURL](https://www.bytescale.com/docs/uploading-with-curl.md)
- [Transform Uploaded Files](https://www.bytescale.com/docs/processing-files.md)
- [Transform External Files](https://www.bytescale.com/docs/processing-external-files.md)

To transform files with Bytescale:

**1**

Get the `/raw/` URL for your uploaded file.

**2**

Replace `/raw/` with a File Processing API (e.g. `/image/`, `/video/`, `/audio/` or `/archive/`).

**3**

Add URL querystring parameters to alter the transformation (per the File Processing API's docs; see below).

**4**

The resulting URL will resolve to the transformed file.

File Processing APIs:

[Image Processing API Read the docs](https://www.bytescale.com/docs/image-processing-api.md)

[Video Processing API Read the docs](https://www.bytescale.com/docs/video-processing-api.md)

[Audio Processing API Read the docs](https://www.bytescale.com/docs/audio-processing-api.md)

[Antivirus API Read the docs](https://www.bytescale.com/docs/antivirus-api.md)

[Archive Processing API Read the docs](https://www.bytescale.com/docs/archive-processing-api.md)

CDN and Caching:

[Bytescale CDN Read the docs](https://www.bytescale.com/docs/cdn.md)

[Edge Cache Read the docs](https://www.bytescale.com/docs/cdn/edge-cache.md)

[Permanent Cache Read the docs](https://www.bytescale.com/docs/cdn/permanent-cache.md)
