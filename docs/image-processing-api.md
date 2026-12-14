> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

# Image Processing API

Scalable image REST API to resize, crop, convert, edit, and optimize images in real-time.

```
https://upcdn.io/W142hJk/image/example.jpg?w=800&h=600
```

### 1 Upload your input

Firstly, your image must be uploaded **or** accessible to Bytescale:

Use the [Bytescale Dashboard](https://www.bytescale.com/dashboard) to upload a file manually.

Use the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md), [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md) or [Bytescale API](https://www.bytescale.com/docs/upload-api/BasicUpload.md) to upload a file programmatically.

Use our [external storage options](https://www.bytescale.com/docs/storage/sources.md) to process external images.

### 2 Build your image URL

Build an image processing URL:

**2a**

Get the raw URL for your file:

`https://upcdn.io/W142hJk/raw/example.jpg`

**2b**

Replace "raw" with "image":

`https://upcdn.io/W142hJk/image/example.jpg`

**2c**

Add querystring parameters to control the output:

`https://upcdn.io/W142hJk/image/example.jpg?w=800&h=600`

### 3 View your image

To view your processed image, simply navigate to the [URL from step 2](https://www.bytescale.com/docs/image-processing-api#url-syntax) or include it in a webpage:

```html
<img src="https://upcdn.io/W142hJk/image/example.jpg?w=800&h=600" />
```

This page is split into sections, to keep each file small. Fetch the section you need:

- [HTTP Response](https://www.bytescale.com/docs/image-processing-api/sections/response.md)
- [Supported File Sources](https://www.bytescale.com/docs/image-processing-api/sections/supported-file-sources.md)
- [Supported File Types](https://www.bytescale.com/docs/image-processing-api/sections/supported-file-types.md)
- [Image Optimization API](https://www.bytescale.com/docs/image-processing-api/sections/image-optimization-api.md)
- [Image Metadata API](https://www.bytescale.com/docs/image-processing-api/sections/image-metadata-api.md)
- [Image Analysis API](https://www.bytescale.com/docs/image-processing-api/sections/image-analysis-api.md)
- [Image Resizing API](https://www.bytescale.com/docs/image-processing-api/sections/image-resizing-api.md)
- [Image Cropping API](https://www.bytescale.com/docs/image-processing-api/sections/image-cropping-api.md)
- [Color Management API](https://www.bytescale.com/docs/image-processing-api/sections/color-management-api.md)
- [Image Canvas API](https://www.bytescale.com/docs/image-processing-api/sections/image-canvas-api.md)
- [Image Adjustment API](https://www.bytescale.com/docs/image-processing-api/sections/image-adjustment-api.md)
- [Image Rotation API](https://www.bytescale.com/docs/image-processing-api/sections/image-rotation-api.md)
- [Image Layer API](https://www.bytescale.com/docs/image-processing-api/sections/image-layering-api.md)
- [Text Layer API](https://www.bytescale.com/docs/image-processing-api/sections/text-layering-api.md)
- [Layer API](https://www.bytescale.com/docs/image-processing-api/sections/layering-api.md)
- [Page Extraction API](https://www.bytescale.com/docs/image-processing-api/sections/page-extraction-api.md)
- [Video Thumbnail API](https://www.bytescale.com/docs/image-processing-api/sections/video-thumbnail-api.md)
- [Miscellaneous Parameters](https://www.bytescale.com/docs/image-processing-api/sections/misc.md)
