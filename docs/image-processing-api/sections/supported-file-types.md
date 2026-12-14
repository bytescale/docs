> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Supported File Types

The Image Processing API can generate images from [images](https://www.bytescale.com/docs/image-processing-api#supported-image-inputs), [videos](https://www.bytescale.com/docs/image-processing-api#supported-video-inputs), and [documents](https://www.bytescale.com/docs/image-processing-api#supported-document-inputs):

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

> Use `f` to specify the output format. Default value is the input image's format if supported as an output format, else JPEG.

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

### Supported Input Documents

The Image Processing API can generate thumbnails from **PDF documents**.

> Use `page` and `page-count` to specify the page to extract. Default values are `page=1` and `page-count=1`.

> The input PDF file must not exceed 1GB.
