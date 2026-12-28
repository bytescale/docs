> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="images"></a>

## Image transformations

Uploadcare's image operations map to the Image Processing API: replace the operations with querystring parameters on an `/image/` URL.

The defaults differ in two ways. Uploadcare chooses the output format for each browser as soon as any operation is applied, while Bytescale keeps the original image's format unless you set `f`. Add `f=webp` to keep serving a modern format. And Uploadcare asks for a `preview`, `resize`, `smart_resize` or `scale_crop` operation in every image URL, while Bytescale needs no particular parameter.

For every parameter and its accepted values, see the [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md).

<a id="images-resizing"></a>

### Resizing

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `-/preview/<width>x<height>/` | `w=<int>&h=<int>&fit=shrink` | Shrinks the image to fit inside both dimensions, keeping the aspect ratio. Never enlarges. |
| `-/preview/` | `w=2048&h=2048&fit=shrink` | With no size, `preview` fits the image inside 2048 by 2048 pixels. If the URL only has it to switch on other operations or the automatic rotation, leave it out. |
| `-/resize/<width>x/` | `w=<int>` | Width in pixels. The height follows the aspect ratio. Both enlarge smaller images. |
| `-/resize/x<height>/` | `h=<int>` | Height in pixels. The width follows the aspect ratio. |
| `-/resize/<width>x<height>/` | `w=<int>&h=<int>&fit=stretch` | Resizes to both dimensions exactly, ignoring the aspect ratio. |
| `-/stretch/off/-/resize/<width>x/` | `w=<int>&fit=shrink` | Resizes without enlarging an image that is already smaller. `-/stretch/on/` is the default on Uploadcare, so drop it. |
| `-/scale_crop/<width>x<height>/` | `w=<int>&h=<int>&fit=crop&crop=top-left` | Fills both dimensions exactly and crops what overflows. Without an alignment, Uploadcare keeps the top-left of the image, so set `crop=top-left` to match. |
| `-/scale_crop/<width>x<height>/center/`<br>`-/scale_crop/<width>x<height>/top/`<br>`-/scale_crop/<width>x<height>/right/`<br>`-/scale_crop/<width>x<height>/bottom/`<br>`-/scale_crop/<width>x<height>/left/` | `crop=center`<br>`crop=top`<br>`crop=right`<br>`crop=bottom`<br>`crop=left` | Which part of the image is kept. Bytescale also has the four corners, such as `crop=bottom-right`. Use the nearest of these nine positions for a percentage alignment such as `30p,25p`. |
| `-/scale_crop/<width>x<height>/smart/` | `w=<int>&h=<int>&fit=crop&crop=smart` | Crops around the most interesting part of the image. Uploadcare looks for faces, then objects, then corner points. Bytescale looks for detail, strong color and skin tones, and does not detect faces or objects, so the two can choose different areas. The same applies to every `smart_*` mode. |
| `-/scale_crop/<width>x<height>/smart_points/` | `w=<int>&h=<int>&fit=crop&crop=smart-entropy` | Keeps the busiest part of the image, for pictures without faces or a clear subject. |

<a id="images-cropping"></a>

### Cropping

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `-/trim/` | `trim=10` | Trims plain or transparent edges. The color tolerance can differ. To add padding, use a separate extension step. |
| `-/crop/image/<ratio>/` | `pad-ratio=<ratio>` | Centers the whole image on a canvas with the requested aspect ratio. The padding uses the background color. |
| `-/crop/<ratio>/`<br>`-/crop/<ratio>/center/` | `crop-ratio=<ratio>` | Crops to the aspect ratio around the center, without resizing. Bytescale always keeps the center. To keep another part, set both `w` and `h` with `fit=crop`, and choose the position with `crop`. |
| `-/crop/<width>x<height>/<x>,<y>/` | `crop-x=<int>&crop-y=<int>&crop-w=<int>&crop-h=<int>` | Cuts out a rectangle. Bare numbers and `px` values are pixels from the top-left corner. Use a `pc` suffix for percentages. Negative offsets are unsupported. Uploadcare can pad a crop beyond the image, while Bytescale clips it. |
| `-/crop/<width>x<height>/` | `crop-x=0&crop-y=0&crop-w=<int>&crop-h=<int>` | Without an alignment, Uploadcare crops from the top-left corner. |
| `-/crop/<width>x<height>/center/`<br>`-/crop/<width>x<height>/50p,50p/` | `crop-x=50pc&crop-y=50pc&crop-w=<int>&crop-h=<int>` | Centers a crop rectangle of the specified size without resizing. |
| `-/crop/50px50p/` | `crop-x=0&crop-y=0&crop-w=50pc&crop-h=50pc` | Keeps half the image width and half the height, starting at the top-left corner. |
| `-/crop/image/50px50p/` | `crop-x=50pc&crop-y=50pc&crop-w=50pc&crop-h=50pc` | A crop tagged with `image` defaults to the center of the image. |
| `-/crop/image/50px50p/100p,100p/` | `crop-x=100pc&crop-y=100pc&crop-w=50pc&crop-h=50pc` | Keeps the bottom-right quarter of the image. Width and height are percentages of the image, and offsets are percentages of the space remaining after sizing the crop. |
| `-/setfill/<color>/` | `bg=<color>` | The color put behind transparent pixels when the output format has no transparency, such as JPEG. White by default on Bytescale. It does not fill the space around a crop that is larger than the image. |

<a id="images-rotating"></a>

### Rotating and flipping

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `-/rotate/90/`<br>`-/rotate/180/`<br>`-/rotate/270/` | `rotate=270`<br>`rotate=180`<br>`rotate=90` | The directions are opposite: Uploadcare rotates counterclockwise and Bytescale rotates clockwise, so use 360 minus the Uploadcare angle. Bytescale accepts any angle from 0 to 360. |
| `-/autorotate/yes/` | `rotate=auto` | Turns the image the way its EXIF orientation says. Bytescale does this by default when there is no explicit rotation. To apply it before an explicit rotation, see Order of transformations. |
| `-/autorotate/no/` | `rotate=0` | Keeps the original pixel orientation. If the URL also requests an explicit rotation, its Bytescale `rotate` parameter already skips EXIF rotation. |
| `-/flip/` | `flip=y` | Flips vertically (top to bottom). |
| `-/mirror/` | `flip=x` | Flips horizontally (left to right). |

<a id="images-format"></a>

### Format, quality and color profile

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `-/format/jpeg/`<br>`-/format/png/`<br>`-/format/webp/` | `f=jpg`<br>`f=png`<br>`f=webp` | The output format. Bytescale also writes AVIF (`f=avif`) and GIF (`f=gif`). |
| `-/progressive/yes/`<br>`-/progressive/no/` | `progressive=jpeg`<br>`progressive=false` | Enables or disables progressive JPEG encoding without changing the selected output format. |
| `-/format/auto/` | `f=avif` | Uploadcare chooses a format from the browser's request, and does so by default whenever a URL has an operation. Bytescale uses the format in the URL, and every current browser displays AVIF. To serve another format to older browsers, use an HTML `<picture>` element whose sources each have a different `f`. |
| `-/format/preserve/` |  | Leave `f` out: Bytescale keeps the original image's format by default. |
| `-/quality/lightest/`<br>`-/quality/lighter/`<br>`-/quality/normal/`<br>`-/quality/better/`<br>`-/quality/best/` | `q=50`<br>`q=70`<br>`q=80`<br>`q=88`<br>`q=95` | Uploadcare has named levels and Bytescale takes a number from 1 to 100, with no fixed conversion between them. These are values to start from: compare the file sizes. Uploadcare describes `lighter` as about 80% of the size of `normal`, `lightest` as about 50%, `better` as about 125% and `best` as about 170%. |
| `-/quality/smart/`<br>`-/quality/smart_retina/` | `q=good`<br>`q=low` | Uploadcare chooses a quality for each image and each format. Bytescale's automatic levels do the same: it scores the result against the original, and encodes once more at a higher quality if the score is too low. |
| `-/strip_meta/all/` |  | Nothing to add. Bytescale always removes EXIF, XMP and IPTC metadata from the images it returns, and removes the ICC profile unless you set `icc`. |
| `-/srgb/fast/`<br>`-/srgb/icc/` | `cm=rgb` | Converts the image to sRGB. This is Bytescale's default, so you can drop it. Bytescale then removes the ICC profile; add `icc=embed` to include an sRGB profile. |
| `-/srgb/keep_profile/` | `cm=keep&icc=keep` | Keeps the image's color model, such as CMYK, and its ICC profile. |
| `-/json/` | `f=meta`<br>`f=meta-out` | Returns information about the image as JSON. `f=meta` describes the original file and `f=meta-out` describes the result of the other parameters. For the `blurhash` that Uploadcare includes, request `f=blurhash`. |
| `-/rasterize/` |  | Nothing to add. An `/image/` URL always turns an SVG into pixels, so every parameter works on it. |

<a id="images-filters"></a>

### Color adjustments, blur, sharpen and rounded corners

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `-/brightness/<-100..100>/` | `lightness=<int>` | Use the same number. Uploadcare's `brightness` adds to every pixel, which is what Bytescale's `lightness` does. Bytescale's own `brightness` multiplies instead. |
| `-/saturation/<-100..500>/` | `saturation=<int>` | Bytescale accepts -100 to 100. Keep negative values as they are, and divide positive values by 5: `-/saturation/100/` doubles the saturation and becomes `saturation=20`. |
| `-/grayscale/` | `grayscale=true` | Removes the color from the image. |
| `-/invert/` | `negate=true` | Inverts the colors. |
| `-/blur/<strength>/` | `blur=<int>` | Divide by 10: Uploadcare's strength is ten times the blur radius, so `-/blur/50/` becomes `blur=5`. A bare `-/blur/` is `blur=1`. Bytescale accepts 1 to 100. |
| `-/sharp/<0-20>/` | `sharpen=<int>` | The scales differ: Bytescale accepts 1 to 100. Start with the same number and adjust by eye. `sharpen=fast` applies a light, automatic amount. |
| `-/border_radius/<radius>/`<br>`-/border_radius/50p/` | `radius=<px>`<br>`radius=50pc` | Rounds the corners of the image, up to a full circle or ellipse. Write percentages with a `pc` suffix. Use an output format with transparency, such as `f=webp` or `f=png`, or set `bg` for the color behind the corners. |
| `-/border_radius/<radius>,<radius>,<radius>,<radius>/` | `radius=<px>,<px>,<px>,<px>` | Rounds each corner separately, clockwise from the top left on both. Bytescale takes one radius or four, so write out the corners that Uploadcare's two and three value forms repeat: `10,20` becomes `10,20,10,20`. It has no separate vertical radii. |

<a id="images-overlays"></a>

### Overlays

In Bytescale an overlay is an image layer: the `image` parameter names the file to draw, and the layer parameters that follow it set its size, position and opacity.

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `-/overlay/<uuid>/` | `image=<path>` | The file path of the overlay image in your Bytescale account, starting with `/`. It can be an SVG. |
| `-/overlay/<uuid>/<width>x<height>/` | `layer-w=<int>&layer-h=<int>` | The largest size the overlay may take, keeping its aspect ratio. Both take pixels and percentages of the image. On both, an overlay with no size is scaled to fit the whole image. |
| `-/overlay/<uuid>/<width>x<height>/<x>,<y>/` | `layer-x=<int>&layer-y=<int>`<br>`gravity=center` | The overlay's position. For pixel offsets use `layer-x` and `layer-y`. For an arbitrary percentage use a `pc` suffix on `layer-x` and `layer-y`: Uploadcare's `10p` is Bytescale's `10pc`. Common positions can also use `gravity`: `0p,0p` is `gravity=top-left`, `center` is `gravity=center` and `100p,100p` is `gravity=bottom-right`. Uploadcare's default is the top-left corner and Bytescale's is the center, so add `gravity=top-left` where an Uploadcare URL gives no position. |
| `-/overlay/<uuid>/50px50p/10p,90p/` | `layer-w=50pc&layer-h=50pc&layer-x=10pc&layer-y=90pc` | Size the image layer relative to the canvas and position it using the space left over. Bytescale's layer box can include transparent margins, so compare placement on overlays with a different aspect ratio. |
| `-/overlay/<uuid>/<width>x<height>/<x>,<y>/<opacity>p/` | `layer-opacity=<int>` | Opacity as a percentage, from 0 to 100. |
| `-/rect/<color>/<width>x<height>/<x>,<y>/` | `rect=<color>,<width>,<height>,<x>,<y>` | Draws a solid rectangle. Use six or eight hexadecimal digits for the color. Use pixels (bare numbers or a `px` suffix) or a `pc` suffix for percentages. Percentage offsets use the space left after sizing the rectangle. |
| `-/overlay/self/` | `image=<path>` | Draws the image over itself. On Bytescale, give `image` the same file path as the URL. The layer is the original file, so it does not include the changes made by earlier parameters. |

<a id="images-text"></a>

### Text

In Bytescale text is a layer too: the `text` parameter holds the words, and the text and layer parameters that follow it set the font, color, size and position.

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `-/text/90px10p/10p,90p/Label/` | `text=Label&layer-w=90pc&layer-h=10pc&layer-x=10pc&layer-y=90pc` | Use percentages for the text box and its position. The font can change how the text fits within the box. |
| `-/text/<width>x<height>/<x>,<y>/<text>/` | `text=<string>&layer-w=<int>&layer-h=<int>&layer-x=<int>&layer-y=<int>` | Draws text inside a box at a position, in pixels. URL-encode the text. Uploadcare's `~s` and `~~` escapes become `%2F` and `~`. |
| `-/text_align/<halign>/<valign>/` | `align=center&valign=center` | Where the text sits inside its box. Both take `left`, `center` or `right`, then `top`, `center` or `bottom`, and both default to the center. |
| `-/font/<size>/` | `font-size=<int>`<br>`font-size=auto` | The units differ. Uploadcare takes pixels, 10 by default. Bytescale's number is on a much larger scale, typically 200 or more, so adjust it by eye. `font-size=auto` makes the text fill its box. |
| `-/font/<color>/` | `color=<color>` | The text color. Black by default on both. |
| `-/font/regular/`<br>`-/font/bold/` | `font-weight=400`<br>`font-weight=700` | The font weight. |
| `-/font/normal/`<br>`-/font/italic/` | `font-style=normal`<br>`font-style=italic` | The font style. |
| `-/font/<family>/` | `font=<path>` | Uploadcare offers the DejaVu and Noto families by name. Bytescale takes the file path of a TTF font file in your account, so upload the font you want to use. |

<a id="images-pdf"></a>

### PDF pages

Uploadcare turns a PDF page into an image with a document conversion job, started through its REST API. On Bytescale, request the PDF through `/image/`.

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `:uuid/document/-/format/jpg/-/page/<n>/` | `f=jpg&page=<int>` | Uploadcare numbers pages from 1. Bytescale numbers them from 0, so subtract 1: `-/page/3/` becomes `page=2`. Without `page`, Bytescale returns the first page. |

Examples

Crop to a thumbnail around the center and convert to WebP

Uploadcare `https://examples.ucarecd.net/22240276-2f06-41f8-9411-755c8ce926ed/-/scale_crop/400x300/center/-/format/webp/`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?w=400&h=300&fit=crop&crop=center&f=webp`

Fit inside 800 by 800 pixels, convert to grayscale and add a watermark in the bottom-right corner

Uploadcare `https://examples.ucarecd.net/22240276-2f06-41f8-9411-755c8ce926ed/-/preview/800x800/-/grayscale/-/overlay/WATERMARK_UUID/25px25p/100p,100p/`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?w=800&h=800&fit=shrink&grayscale=true&image=/watermark.svg&layer-w=200&gravity=bottom-right`
