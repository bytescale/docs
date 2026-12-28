> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

# Image Processing API

Resize, crop, convert and optimize any image by changing its URL.

https://upcdn.io/W142hJk/image/launch.jpg?w=800&h=600

<a id="usage"></a>

## Usage

1. <a id="upload"></a>

   ### Upload your input

   Your image needs to be uploaded, or somewhere Bytescale can reach it:

   - **By hand** in the [Bytescale Dashboard](https://www.bytescale.com/signin).
   - **From your code** with the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md), [SDKs](https://www.bytescale.com/docs/sdks.md) or [API](https://www.bytescale.com/docs/apis.md).
   - **From where it is now**, using [external storage](https://www.bytescale.com/docs/storage/sources.md).
2. <a id="url-syntax"></a>

   ### Build your image URL

   1. Get the raw URL for your file  
      `https://upcdn.io/W142hJk/raw/launch.jpg`
   2. Replace “raw” with “image”  
      `https://upcdn.io/W142hJk/image/launch.jpg`
   3. Add parameters to control the output  
      `https://upcdn.io/W142hJk/image/launch.jpg?w=800&h=600`
3. <a id="get-the-result"></a>

   ### View your image

   Open the URL from step 2, or put it in a webpage:

   ```html
   <img
     src="https://upcdn.io/W142hJk/image/launch.jpg?w=800&h=600"
     alt="A rocket"
   />
   ```

<a id="guides"></a>

## Guides

- ### [Make it smaller](https://www.bytescale.com/docs/image-processing-api/optimize.md)

  `?w=1080&f=webp`
- ### [Crop to what matters](https://www.bytescale.com/docs/image-processing-api/crop.md)

  `?w=400&h=400&crop=smart`
- ### [Resize](https://www.bytescale.com/docs/image-processing-api/resize.md)

  `?w=800`
- ### [Add a watermark](https://www.bytescale.com/docs/image-processing-api/watermark.md)

  `?image=/logo.png&layer-w=300&gravity=top-left`
- ### [Blur](https://www.bytescale.com/docs/image-processing-api/blur.md)

  `?w=800&blur=20`
- ### [Black and white](https://www.bytescale.com/docs/image-processing-api/black-and-white.md)

  `?grayscale=true`

[API reference Every image parameter, on one page](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="response"></a>

## HTTP response

The body is the processed image. It’s JSON when you use the [Image Analysis API](https://www.bytescale.com/docs/image-processing-api/reference.md#image-analysis-api) or [Image Metadata API](https://www.bytescale.com/docs/image-processing-api/reference.md#image-metadata-api), or if there’s an [error](https://www.bytescale.com/docs/types/ErrorResponse.md).

- [Images](https://www.bytescale.com/docs/image-processing-api.md#supported-image-inputs)  
  ~600 ms  
  Resizing a 10 MB JPEG
- [Documents](https://www.bytescale.com/docs/image-processing-api.md#supported-document-inputs)  
  ~300 ms  
  Thumbnail of a 5 MB PDF
- [Videos](https://www.bytescale.com/docs/image-processing-api.md#supported-video-inputs)  
  ~5 s  
  Thumbnail of a 1.5 GB MP4

That’s for the first request only. The result is then [kept](https://www.bytescale.com/docs/cdn/permanent-cache.md) and [cached at the edge](https://www.bytescale.com/docs/cdn/edge-cache.md), so later requests take under 100 ms.

<a id="resizing"></a>

## Image Resizing API

Set a width with `w`, a height with `h`, or both. Then choose with `fit` how the image fills them. Every value is in the [API reference](https://www.bytescale.com/docs/image-processing-api/reference.md#image-resizing-api).

![A rocket lifting off](https://assets.bytescale.com/website/237164fc950123fabc30234ebb12c08c.webp)

`fit=crop`  
Fills the size and trims the rest

![A rocket lifting off](https://assets.bytescale.com/website/237164fc950123fabc30234ebb12c08c.webp)

`fit=max`  
Keeps the whole image

![A rocket lifting off](https://assets.bytescale.com/website/237164fc950123fabc30234ebb12c08c.webp)

`fit=stretch`  
Ignores the image’s shape

<a id="responsive-images"></a>

## Responsive Images

A responsive image lets each visitor's browser download the smallest version of an image that still looks sharp on their screen. The Image Processing API resizes an image from its URL, so every version is the same URL with a different `w`.

<a id="srcset"></a>

### Responsive images with srcset

List one image at several widths in `srcset`, and the browser downloads the one that fits the visitor's screen:

```html
<img
  src="https://upcdn.io/W142hJk/image/launch.jpg?f=webp&amp;f2=jpg&amp;q=70&amp;fit=width&amp;w=1600"
  srcset="https://upcdn.io/W142hJk/image/launch.jpg?f=webp&amp;f2=jpg&amp;q=70&amp;fit=width&amp;w=480 480w,
          https://upcdn.io/W142hJk/image/launch.jpg?f=webp&amp;f2=jpg&amp;q=70&amp;fit=width&amp;w=800 800w,
          https://upcdn.io/W142hJk/image/launch.jpg?f=webp&amp;f2=jpg&amp;q=70&amp;fit=width&amp;w=1200 1200w,
          https://upcdn.io/W142hJk/image/launch.jpg?f=webp&amp;f2=jpg&amp;q=70&amp;fit=width&amp;w=1600 1600w,
          https://upcdn.io/W142hJk/image/launch.jpg?f=webp&amp;f2=jpg&amp;q=70&amp;fit=width&amp;w=2400 2400w,
          https://upcdn.io/W142hJk/image/launch.jpg?f=webp&amp;f2=jpg&amp;q=70&amp;fit=width&amp;w=3200 3200w"
  sizes="100vw"
  width="1600"
  height="1056"
  style="width: 100%; height: auto"
  alt="A rocket lifting off"
  loading="lazy"
>
```

- `srcset` lists the image at several widths. Each entry is the same URL with a different `w`, and `fit=width` sets the height from the width, so the image keeps its shape.
- `sizes` tells the browser how wide the image appears on your page, so it can choose an entry before the page is laid out. Use `100vw` for an image that spans the screen. For an image that never appears wider than 800 pixels, use `(max-width: 800px) 100vw, 800px`.
- Choose widths from a small phone up to twice the widest the image appears, so it stays sharp on high-density screens. A width beyond the original image's width adds nothing.
- `width` and `height` reserve the image's space, so the page does not shift when the image loads.
- `loading="lazy"` delays the download until the image is near the screen. For an image at the top of the page, use `fetchpriority="high"` instead.
- The other parameters apply to every width. See the [Image Optimization API](https://www.bytescale.com/docs/image-processing-api/reference.md#image-optimization-api) for the format and quality parameters.

<a id="nextjs-image-loader"></a>

### Next.js image loader

The Next.js `Image` component writes its own `srcset`. A custom loader makes it request each width from the Image Processing API.

Create the loader, for example in `bytescale-loader.js`:

```javascript
"use client";

const accountId = "W142hJk"; // Replace with your account ID.

export default function bytescaleLoader({ src, width, quality }) {
  // Give src the raw account file path, e.g. "/photos/photo#1.jpg".
  // Encode ! as well because Bytescale reserves it in delivery URLs.
  const path = src.split("/").map(encodeURIComponent).join("/").replace(/!/g, "%21");
  const query = new URLSearchParams({
    f: "webp",
    f2: "jpg",
    q: String(quality || 70),
    fit: "shrink",
    w: String(width)
  });
  return `https://upcdn.io/${accountId}/image${path}?${query}`;
}
```

Register the loader in `next.config.js`:

```javascript
module.exports = {
  images: {
    loader: "custom",
    loaderFile: "./bytescale-loader.js"
  }
};
```

Then give the `Image` component the file's path in your account as its `src`:

```jsx
import Image from "next/image";

export default function Page() {
  return (
    <Image
      src="/launch.jpg"
      alt="A rocket lifting off"
      width={3500}
      height={2310}
      sizes="100vw"
      style={{ width: "100%", height: "auto" }}
    />
  );
}
```

`fit=shrink` keeps the image at its original size when Next.js asks for a larger width.

<a id="supported-file-sources"></a>

## Supported File Sources

Use [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md) for the fastest image transformations. Bytescale can fetch the source image more quickly when it needs to generate a result. An external origin far from Bytescale's image processing region can add substantial latency.

Input files can be pulled from the following sources:

- [Built-in Storage](https://www.bytescale.com/docs/storage/sources/built-in.md)
- [AWS S3 Bucket](https://www.bytescale.com/docs/storage/sources/aws-s3.md)
- [Cloudflare R2](https://www.bytescale.com/docs/storage/sources/cloudflare-r2.md)
- [DigitalOcean Spaces](https://www.bytescale.com/docs/storage/sources/digitalocean-spaces.md)
- [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md)
- [Azure Storage](https://www.bytescale.com/docs/storage/sources/azure-storage.md)
- [External HTTP URL](https://www.bytescale.com/docs/storage/sources/http.md)

> To create an external file source: create a folder in the [Bytescale Dashboard](https://www.bytescale.com/dashboard) and edit its storage settings.

<a id="supported-file-types"></a>

## Supported File Types

The Image Processing API can generate images from [images](https://www.bytescale.com/docs/image-processing-api.md#supported-image-inputs), [videos](https://www.bytescale.com/docs/image-processing-api.md#supported-video-inputs), and [documents](https://www.bytescale.com/docs/image-processing-api.md#supported-document-inputs):

<a id="supported-image-inputs"></a>

### Supported Input Images

The Image Processing API can generate images from the following **image inputs**:

- AVIF
- BMP
- GIF (Animated GIFs: use `page` to extract a specific frame.)
- HEIC
- HEIF
- JFIF
- JP2
- JPEG (Progressive-scan JPEGs: up to 256 million input pixels per image are supported. Baseline JPEGs can be much larger.)
- JPF
- PNG
- RAW
- SVG
- TIFF (Multi-page TIFFs: use `page` to extract a specific page.)
- WebP (Animated WebPs: use `page` to extract a specific frame.)

> Use `f=tiff` for TIFF or `f=jp2` for JPEG 2000. If you omit `f`, the API keeps the input format when supported by default and otherwise returns JPEG.

<a id="supported-video-inputs"></a>

### Supported Input Videos

The Image Processing API can generate video thumbnails from the following **video inputs**:

| File Extension(s) | Video Container | Video Codecs |
| --- | --- | --- |
| .gif | No Container | GIF 87a, GIF 89a |
| .m2v, .mpeg, .mpg | No Container | AVC (H.264), DV/DVCPRO, HEVC (H.265), MPEG-1, MPEG-2 |
| .3g2 | 3G2 | AVC (H.264), H.263, MPEG-4 part 2 |
| .3gp | 3GP | AVC (H.264), H.263, MPEG-4 part 2 |
| .wmv | Advanced Systems Format (ASF) | VC-1 |
| .flv | Adobe Flash | AVC (H.264), Flash 9 File, H.263 |
| .avi | Audio Video Interleave (AVI) | Uncompressed, Canopus HQ, DivX/Xvid, DV/DVCPRO, MJPEG |
| .mxf | Interoperable Master Format (IMF) | Apple ProRes, JPEG 2000 (J2K) |
| .mxf | Material Exchange Format (MXF) | Uncompressed, AVC (H.264), AVC Intra 50/100, Apple ProRes (4444, 4444 XQ, 422, 422 HQ, LT, Proxy), DV/DVCPRO, DV25, DV50, DVCPro HD, JPEG 2000 (J2K), MPEG-2, Panasonic P2, SonyXDCam, SonyXDCam MPEG-4 Proxy, VC-3 |
| .mkv | Matroska | AVC (H.264), MPEG-2, MPEG-4 part 2, PCM, VC-1 |
| .mpg, .mpeg, .m2p, .ps | MPEG Program Streams (MPEG-PS) | MPEG-2 |
| .m2t, .ts, .tsv | MPEG Transport Streams (MPEG-TS) | AVC (H.264), HEVC (H.265), MPEG-2, VC-1 |
| .dat, .m1v, .mpeg, .mpg, .mpv | MPEG-1 System Streams | MPEG-1, MPEG-2 |
| .mp4, .mpeg4 | MPEG-4 | Uncompressed, DivX/Xvid, H.261, H.262, H.263, AVC (H.264), AVC Intra 50/100, HEVC (H.265), JPEG 2000, MPEG-2, MPEG-4 part 2, VC-1 |
| .mov, .qt | QuickTime | Uncompressed, Apple ProRes (4444, 4444 XQ, 422, 422 HQ, LT, Proxy), DV/DVCPRO, DivX/Xvid, H.261, H.262, H.263, AVC (H.264), AVC Intra 50/100, HEVC (H.265), JPEG 2000 (J2K), MJPEG, MPEG-2, MPEG-4 part 2, QuickTime Animation (RLE) |
| .webm | WebM | VP8, VP9 |

> Bytescale supports up to 16384x16384 inputs for most video codecs. AVC (H.264) inputs are limited to 16384x8192.
>
> Some codec profiles are not supported by Bytescale. It is worth noting that AVC (H.264) High 4:4:4 Predictive is currently not supported. We aim to provide a full list of supported profiles in the near future.

> Use `t` to specify the time to extract the video thumbnail from (in seconds). Default value is `t=auto`.

<a id="supported-document-inputs"></a>

### Supported Input Documents

The Image Processing API can generate thumbnails from **PDF documents**.

> PDF thumbnails use the first page by default (`page=0` and `page-count=1`). Use the [Page Extraction API](https://www.bytescale.com/docs/image-processing-api/reference.md#page-extraction-api) to select a different page or extract multiple pages.

> The input PDF file must not exceed 1GB.
