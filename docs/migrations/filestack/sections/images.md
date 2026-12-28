> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="images"></a>

## Image transformations

Filestack's image tasks map to the Image Processing API: replace the tasks with querystring parameters on an `/image/` URL.

With no parameters, an `/image/` URL returns the image at its original size. Bytescale keeps the original image's format unless you set `f`. TIFF inputs come back as JPEG by default. Use `f=tiff` to choose TIFF output explicitly.

For every parameter and its accepted values, see the [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md).

<a id="images-resizing"></a>

### Resizing

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `resize=filter:catrom`<br>`resize=filter:nearest`<br>`resize=filter:mitchell`<br>`resize=filter:lanczos2`<br>`resize=filter:lanczos3` | `resize-filter=cubic`<br>`resize-filter=nearest`<br>`resize-filter=mitchell`<br>`resize-filter=lanczos2`<br>`resize-filter=lanczos3` | Set the filter with the width and height of its resize step. Output pixels can differ between implementations. |
| `resize=width:<px>` | `w=<int>` | Width in pixels. Filestack accepts 1 to 10000, Bytescale 1 to 65535. With only a width, both keep the aspect ratio. |
| `resize=height:<px>` | `h=<int>` | Height in pixels, with the same ranges. |
| `resize=width:<px>,height:<px>`<br>`resize=fit:clip` | `w=<int>&h=<int>&fit=max` | Fits the image inside both dimensions and keeps the aspect ratio. Both enlarge smaller images. `fit:clip` is Filestack's default, so use `fit=max` wherever a Filestack URL sets both dimensions without a `fit`. |
| `resize=fit:max` | `fit=shrink` | Like `fit:clip`, but never enlarges an image that is already smaller. Note the names: Filestack's `max` is Bytescale's `shrink`, and Bytescale's `max` is Filestack's `clip`. |
| `resize=fit:crop` | `fit=crop&crop=center` | Fills both dimensions exactly and crops what overflows. Needs both `w` and `h`. Filestack keeps the center of the image by default. Bytescale's default is `crop=smart`, so set `crop=center` to match. |
| `resize=fit:scale` | `fit=stretch` | Stretches to both dimensions, ignoring the aspect ratio. |
| `resize=align:center`<br>`resize=align:top`<br>`resize=align:bottom`<br>`resize=align:left`<br>`resize=align:right` | `crop=center`<br>`crop=top`<br>`crop=bottom`<br>`crop=left`<br>`crop=right` | Which part of the image `fit=crop` keeps. |
| `resize=align:[top,left]`<br>`resize=align:[top,right]`<br>`resize=align:[bottom,left]`<br>`resize=align:[bottom,right]` | `crop=top-left`<br>`crop=top-right`<br>`crop=bottom-left`<br>`crop=bottom-right` | Keeps a corner. Filestack's two-value array becomes one hyphenated value. |

<a id="images-cropping"></a>

### Cropping

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `crop=dim:[<x>,<y>,<width>,<height>]` | `crop-x=<int>&crop-y=<int>&crop-w=<int>&crop-h=<int>` | Cuts out a rectangle, in pixels, measured from the top-left corner. If the rectangle reaches past the edge, Filestack drops the part outside the image, while Bytescale moves the rectangle back inside it. |
| `smart_crop=width:<px>,height:<px>`<br>`smart_crop=mode:auto` | `w=<int>&h=<int>&fit=crop&crop=smart` | Crops to an exact size around the most interesting part of the image. Bytescale looks for detail, strong color and skin tones. `crop=smart-entropy` picks the busiest area instead. |

<a id="images-rotating"></a>

### Rotating and flipping

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `rotate=deg:<degrees>` | `rotate=<int>` | Degrees clockwise on both. Filestack accepts 0 to 359, Bytescale 0 to 360. |
| `rotate=deg:exif` | `rotate=auto` | Turns the image the way its EXIF orientation says. Bytescale does this by default whenever no other `rotate` is given, so you can usually drop it. |
| `rotate=exif:false` | `rotate=0` | Keeps the original pixel orientation. If the task also sets `deg`, use its rotation. Bytescale strips the EXIF orientation tag when encoding. |
| `rotate=background:<color>` | `bg=<color>`<br>`bg-force=true` | The color of the corners a rotation exposes. Filestack's default is white. Bytescale leaves them transparent in PNG, WebP, AVIF and GIF output, and fills them with `bg` (white by default) in JPEG output. Add `bg-force=true` to fill them in every format. |
| `flip` | `flip=y` | Flips vertically (top to bottom). |
| `flop` | `flip=x` | Flips horizontally (left to right). |

<a id="images-format"></a>

### Format, quality and color

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `output=format:jpg`<br>`output=format:png`<br>`output=format:webp`<br>`output=format:avif`<br>`output=format:gif` | `f=jpg`<br>`f=png`<br>`f=webp`<br>`f=avif`<br>`f=gif` | The output format. |
| `output=density:<1-500>` | `density=<int>` | Render a PDF or SVG at the requested DPI. The selected pages must fit within 20 million rendered pixels. |
| `output=format:tiff` | `f=tiff` | Writes a lossless TIFF. The current Filestack Processing API lists other output formats, so check which TIFF URLs your application currently uses. |
| `pjpg`<br>`output=format:pjpg` | `f=jpg&progressive=true` | Returns a progressive JPEG. Set `q` to choose an explicit JPEG quality. |
| `pjpg=quality:<1-100>` | `f=jpg&progressive=true&q=<int>` | Returns a progressive JPEG at the requested quality. |
| `auto_image` | `f=avif` | Filestack chooses a format from the browser's request. Bytescale uses the format in the URL, and every current browser displays AVIF. To serve another format to older browsers, use an HTML `<picture>` element whose sources each have a different `f`. |
| `output=quality:<1-100>`<br>`quality=value:<1-100>` | `q=<int>` | 1 to 100 on both. Filestack's `output=quality` defaults to 95. Its separate `quality` task never makes a file bigger than the original; `q` has no such check. |
| `output=colorspace:rgb`<br>`output=colorspace:cmyk`<br>`output=colorspace:input` | `cm=rgb`<br>`cm=cmyk`<br>`cm=keep` | The color model of the output. Both default to RGB. |
| `output=background:<color>` | `bg=<color>` | The color put behind transparent pixels when the output format has no transparency, such as JPEG. White by default on Bytescale. |
| `no_metadata`<br>`output=strip:true`<br>`compress=metadata:false`<br>`pjpg=metadata:false` |  | Nothing to add. Bytescale always removes EXIF, XMP and IPTC metadata from the images it returns, and removes the ICC profile unless you set `icc`. |
| `imagesize` | `f=meta`<br>`f=meta-out` | Returns the image's size as JSON, under `dimensions`. `f=meta` describes the original file, and `f=meta-out` describes the result of the other parameters, which is what `imagesize` does at the end of a chain. |

<a id="images-filters"></a>

### Filters and adjustments

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `blur=amount:<0-20>` | `blur=<int>` | Use the same number. Both scales follow the blur radius closely, so `blur=amount:5` looks like `blur=5`. Bytescale accepts 1 to 100. |
| `sharpen=amount:<0-20>` | `sharpen=<int>` | The scales differ: Bytescale accepts 1 to 100. Start with the same number and adjust by eye. `sharpen=fast` applies a light, automatic amount. |
| `blackwhite=threshold:<0-100>` | `bw-threshold=<int>` | Converts to black and white while preserving alpha. The luminance calculation can differ. |
| `pixelate` | `pixelate=2` | Pixelates the whole image. Use the Filestack amount as the approximate block size. Sampling can differ. |
| `vignette` | `vignette=20` | Approximates the default Gaussian transparency mask. Its shape and softness can differ. The linear mode and custom background need manual conversion. |
| `rounded_corners=radius:<px>`<br>`rounded_corners=radius:max` | `radius=<px>`<br>`radius=50pc` | Rounds the corners of the image. Without a radius, Filestack uses about 10 pixels. Use an output format with transparency, such as `f=webp` or `f=png`, or set `bg` for the color behind the corners. |
| `circle` | `crop-ratio=1:1&radius=50pc` | Crops the image to a centered square, then rounds it to a circle. Use an output format with transparency, such as `f=webp` or `f=png`, or set `bg` for the color behind the corners. |
| `circle=background:<color>` | `crop-ratio=1:1&radius=50pc&bg=<color>&bg-force=true` | The color behind the corners, which `rounded_corners` also accepts. Bytescale fills every transparent pixel with it, after any later steps. |
| `monochrome` | `grayscale=true` | Removes the color from the image. |
| `negative` | `negate=true` | Inverts the colors. |
| `modulate=brightness:<0-10000>` | `brightness=<int>` | Filestack's value is a percentage where 100 leaves the image unchanged. Bytescale's runs from -100 to 100, where 0 leaves it unchanged. Above 100, use (Filestack value - 100) / 5, so `brightness:150` becomes `brightness=10`. Below 100, use Filestack value - 100, so `brightness:50` becomes `brightness=-50`. Bytescale's maximum is six times the original brightness. |
| `modulate=saturation:<0-10000>` | `saturation=<int>` | Converted the same way as brightness: `saturation:200` becomes `saturation=20`, and `saturation:50` becomes `saturation=-50`. |
| `modulate=hue:<0-359>` | `hue=<int>` | Degrees of rotation around the color wheel. Bytescale accepts -180 to 180, so subtract 360 from values above 180: `hue:270` becomes `hue=-90`. |

<a id="images-watermarks"></a>

### Watermarks and borders

In Bytescale a watermark is an image layer: the `image` parameter names the file to draw, and the layer parameters that follow it set its size and position.

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `watermark=file:<handle>` | `image=<path>` | The file path of the overlay image in your Bytescale account, starting with `/`. It can be an SVG. Add `layer-opacity=<0-100>` to make it see-through. |
| `watermark=size:<percent>` | `layer-w=<int>`<br>`layer-h=<int>` | Filestack sizes the overlay as a percentage. Bytescale takes its width or height in pixels and keeps its aspect ratio. Always set one: without a size, the overlay is scaled to cover the whole image. |
| `watermark=position:[top,left]`<br>`watermark=position:[top,center]`<br>`watermark=position:[top,right]`<br>`watermark=position:[middle,left]`<br>`watermark=position:[middle,center]`<br>`watermark=position:[middle,right]`<br>`watermark=position:[bottom,left]`<br>`watermark=position:[bottom,center]`<br>`watermark=position:[bottom,right]` | `gravity=top-left`<br>`gravity=top`<br>`gravity=top-right`<br>`gravity=left`<br>`gravity=center`<br>`gravity=right`<br>`gravity=bottom-left`<br>`gravity=bottom`<br>`gravity=bottom-right` | A single Filestack value, such as `position:top`, maps to the `gravity` of the same name, and `position:middle` to `gravity=center`. For an exact position use `layer-x` and `layer-y`, in pixels. `padding` keeps the overlay away from the edge. |
| `border=width:<px>,color:<color>` | `extend=<int>&extend-color=<color>` | Adds a border around the outside of the image, making it larger. Set `extend-color`: its default is transparent, which becomes the `bg` color in JPEG output. |
| `border=background:<color>` | `extend=<int>&extend-color=<color>&bg=<color>&bg-force=true` | For an opaque background, combine the border color over that background and use the combined color for both `extend-color` and `bg`. Bytescale fills transparent pixels at output, after any later steps. |

<a id="images-pdf"></a>

### PDF pages

Both services can return a page of a PDF as an image. On Bytescale, request the PDF through `/image/`.

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `output=format:png,page:<n>` | `f=png&page=<int>` | Filestack numbers pages from 1. Bytescale numbers them from 0, so subtract 1: `page:3` becomes `page=2`. Without `page`, Bytescale returns the first page. |

Examples

Crop to a thumbnail and convert to WebP

Filestack `https://cdn.filestackcontent.com/resize=width:400,height:300,fit:crop/output=format:webp,quality:80/pdn7PhZdT02GoYZCVYeF`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?w=400&h=300&fit=crop&crop=center&f=webp&q=80`

Rotate, convert to grayscale and add a watermark in the bottom-right corner

Filestack `https://cdn.filestackcontent.com/rotate=deg:90/monochrome/watermark=file:WATERMARK_HANDLE,position:[bottom,right]/pdn7PhZdT02GoYZCVYeF`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?rotate=90&grayscale=true&image=/watermark.svg&layer-w=200&gravity=bottom-right`
