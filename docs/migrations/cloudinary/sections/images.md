> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="images"></a>

## Image transformations

Cloudinary's `/image/upload/` transformations map to Bytescale's Image Processing API. Replace `/raw/` with `/image/` in a Bytescale file URL, then translate the Cloudinary transformations into the corresponding Bytescale query parameters.

The defaults are close. With no transformations, both return the image at its original size and in its original format, and both turn the image the way its EXIF orientation says when they process it. Bytescale always removes metadata from the images it returns.

For every parameter and its accepted values, see the [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md).

<a id="images-resizing"></a>

### Resizing

Cloudinary's crop mode (`c_`) and its `w_` and `h_` qualifiers become `w`, `h` and `fit`. With only one of `w` and `h`, both services keep the aspect ratio.

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `w_<px>` | `w=<int>` | Width in pixels. Both enlarge smaller images. |
| `h_<px>` | `h=<int>` | Height in pixels. |
| `w_0.5`<br>`h_0.5` | `w=50pc`<br>`h=50pc` | Multiply the Cloudinary fraction by 100 and add a `pc` suffix. The percentage refers to the width or height at that step, after any earlier operations. |
| `c_scale,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=stretch` | Resizes to both dimensions exactly, ignoring the aspect ratio. `c_scale` is Cloudinary's default, so use `fit=stretch` wherever a Cloudinary URL sets both dimensions without a `c_`. |
| `c_pad,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=max&pad-ratio=<ratio>` | With centered placement, fits the image inside the target size and pads it to that aspect ratio. Set the padding color with the background parameter. |
| `c_lpad,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=shrink&pad-ratio=<ratio>` | With centered placement, shrinks a larger image to fit the target size and pads it to that aspect ratio, as `c_pad` does. Cloudinary pads a smaller image out to the full target size; Bytescale keeps it at its own size and pads it only to the aspect ratio. |
| `c_fit,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=max` | Fits the image inside both dimensions, keeping the aspect ratio. Both enlarge smaller images. |
| `c_limit,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=shrink` | Like `c_fit`, but never enlarges an image that is already smaller. |
| `c_mfit,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=enlarge` | Like `c_fit`, but never shrinks an image that is already larger. |
| `c_fill,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=crop&crop=center` | Fills both dimensions exactly and crops what overflows. Cloudinary keeps the center of the image by default. Bytescale's default is `crop=smart`, so set `crop=center` to match. Both enlarge smaller images. |
| `ar_<ratio>,c_fill,w_<px>`<br>`ar_<ratio>,c_fill,h_<px>` | `w=<int>&h=<int>&fit=crop&crop=center` | Work out the missing dimension from the aspect ratio: `ar_16:9,c_fill,w_800` becomes `w=800&h=450&fit=crop&crop=center`. |
| `dpr_<ratio>` | `w=<int>&h=<int>` | Multiply `w` and `h` by the pixel ratio: `w_200,dpr_2.0` becomes `w=400`. Cloudinary applies the ratio to every size in the URL, including border widths. In HTML, list one URL per density in the `srcset` attribute. |
| `g_north_west`<br>`g_north`<br>`g_north_east`<br>`g_west`<br>`g_center`<br>`g_east`<br>`g_south_west`<br>`g_south`<br>`g_south_east` | `crop=top-left`<br>`crop=top`<br>`crop=top-right`<br>`crop=left`<br>`crop=center`<br>`crop=right`<br>`crop=bottom-left`<br>`crop=bottom`<br>`crop=bottom-right` | With `c_fill`, the part of the image that is kept. Cloudinary uses compass points and Bytescale uses edges and corners, in the same order here. |
| `c_fill,g_auto,w_<px>,h_<px>` | `w=<int>&h=<int>&fit=crop&crop=smart` | Crops around the most interesting part of the image. Cloudinary uses a trained model that favors faces and subjects. Bytescale looks for detail, strong color and skin tones, and does not detect faces or objects, so the two can choose different areas. |

<a id="images-cropping"></a>

### Cropping

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `e_trim` | `trim=10` | Trims plain or transparent edges. The color tolerance can differ. Use a separate extension step to add padding. |
| `ar_<ratio>,c_fill`<br>`ar_<ratio>,c_crop` | `crop-ratio=<ratio>` | Without a width or a height, crops to the aspect ratio and does not resize. Write a decimal ratio with `:1`: `ar_1.5` becomes `crop-ratio=1.5:1`. Bytescale always keeps the center. To keep another part, set both `w` and `h` with `fit=crop`, and choose the position with `crop`. |
| `c_crop,w_<px>,h_<px>,x_<px>,y_<px>` | `crop-x=<int>&crop-y=<int>&crop-w=<int>&crop-h=<int>` | Cuts out a rectangle, in pixels, measured from the top-left corner, without resizing. Bytescale moves a rectangle that reaches outside the image back inside it. |
| `c_crop,g_xy_center,w_<px>,h_<px>,x_<px>,y_<px>` | `crop-x=<int>&crop-y=<int>&crop-w=<int>&crop-h=<int>` | For explicit pixel coordinates and dimensions, subtract half the width and height, rounded down, from the center coordinates. A 400 × 200 crop centered at (500, 350) starts at (300, 250). |
| `c_crop,w_<px>,h_<px>`<br>`c_crop,g_center,w_<px>,h_<px>` | `crop-x=50pc&crop-y=50pc&crop-w=<int>&crop-h=<int>` | A crop from the center, Cloudinary's default when a URL gives no gravity, X or Y. Bytescale measures a percentage offset across the space left beside the crop, so `50pc` centers it, with a half pixel rounded the same way. For a fractional size such as `w_0.5`, use a `pc` size such as `crop-w=50pc`. Cloudinary can round a fractional size a few pixels smaller. |
| `c_crop,g_south_east,w_<px>,h_<px>` | `crop-x=100pc&crop-y=100pc&crop-w=<int>&crop-h=<int>` | A crop from a named position. Each gravity uses `0`, `50pc` or `100pc` for `crop-x` and `crop-y`: `g_north` is `crop-x=50pc&crop-y=0`, `g_east` is `crop-x=100pc&crop-y=50pc` and `g_south_west` is `crop-x=0&crop-y=100pc`. |
| `c_crop,g_north_west,w_<px>,h_<px>` | `crop-x=0&crop-y=0&crop-w=<int>&crop-h=<int>` | A crop from the top-left corner. |

<a id="images-rotating"></a>

### Rotating and flipping

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `a_<degrees>` | `rotate=<int>` | Rotates clockwise on both. Bytescale accepts 0 to 360, so add 360 to a negative angle: `a_-90` becomes `rotate=270`. The corners left empty are transparent, or the `bg` color in formats without transparency. |
| `a_ignore` | `rotate=0` | Keeps the original pixel orientation and skips EXIF rotation. |
| `a_hflip` | `flip=x` | Flips horizontally (left to right). |
| `a_vflip` | `flip=y` | Flips vertically (top to bottom). |
| `a_hflip.vflip` | `rotate=180` | Flipping both ways is a half turn. |

<a id="images-format"></a>

### Format, quality and color profile

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `.jpg`<br>`.png`<br>`.webp`<br>`.avif`<br>`.gif` | `f=jpg`<br>`f=png`<br>`f=webp`<br>`f=avif`<br>`f=gif` | The output format, when it is set by the extension after the public ID. With no `f`, Bytescale keeps the original format for these inputs. |
| `f_jpg`<br>`f_png`<br>`f_webp`<br>`f_avif`<br>`f_gif` | `f=jpg`<br>`f=png`<br>`f=webp`<br>`f=avif`<br>`f=gif` | The output format, when it is set by a parameter. On Cloudinary, `f_` wins over the extension. |
| `.tiff`<br>`.tif`<br>`f_tiff`<br>`f_tif` | `f=tiff` | Writes a lossless TIFF and preserves transparency. Select `f=tiff` explicitly. Use `page` and `page-count` to control which pages the result includes. |
| `.jp2`<br>`f_jp2` | `f=jp2` | Writes JPEG 2000 and supports transparency. Use numeric `q` to control lossy quality or `l=true` for lossless encoding. Quality settings may look different after migration. |
| `fl_png8` | `f=png` | For PNG output, uses an indexed palette. The palette and dithering may differ. Leave lossless encoding off to keep the image indexed. |
| `fl_png32` | `f=png32` | For PNG output, writes eight bits per red, green, blue and alpha channel, including when the image is opaque. |
| `fl_png24` | `f=png32` | For PNG output, writes full color. Bytescale has no full-color PNG without an alpha channel, so `f=png32` also stores one and the file can be a little larger. |
| `fl_progressive`<br>`fl_progressive:none` | `progressive=true`<br>`progressive=false` | Enables or disables progressive JPEG and interlaced PNG or GIF encoding. |
| `fl_progressive:semi`<br>`fl_progressive:steep` | `progressive=true` | Bytescale uses its standard progressive scan sequence for both Cloudinary scan modes. |
| `f_auto` | `f=avif` | Cloudinary chooses a format from the browser's request. Bytescale uses the format in the URL, and every current browser displays AVIF. To serve another format to older browsers, use an HTML `<picture>` element whose sources each have a different `f`. |
| `fl_preserve_transparency` | `f=avif` | With Cloudinary's `f_auto`, the flag ensures transparent pixels survive format selection. Bytescale's translator selects AVIF explicitly, which preserves alpha. |
| `q_<1-100>` | `q=<int>` | Quality from 1 to 100, for JPEG, WebP and AVIF. The two encoders differ, so compare a few images before settling on a number. |
| `q_auto`<br>`q_auto:good`<br>`q_auto:best`<br>`q_auto:eco`<br>`q_auto:low` | `q=auto`<br>`q=good`<br>`q=best`<br>`q=eco`<br>`q=low` | Automatic quality, with the same four levels. Bytescale chooses a quality for each image as well: it scores the result against the original, and encodes once more at a higher quality if the score is too low. `q=auto` is the same as `q=good`. |
| `b_<color>` | `bg=<color>`<br>`bg=<color>&bg-force=true` | The color behind transparent pixels. `bg` on its own applies when the output format has no transparency, such as JPEG, and is white by default. Add `bg-force=true` to fill the transparent pixels of a PNG, WebP, AVIF or GIF as well, as Cloudinary does. |
| `cs_srgb` | `cm=rgb` | Converts the image to sRGB. This is Bytescale's default, so you can drop it. |
| `cs_cmyk`<br>`cs_keep_cmyk` | `cm=cmyk`<br>`cm=keep` | Converts to CMYK, or keeps the color model the image already has. |
| `cs_icc:<public_id>` | `cm=rgb&icc=set&iccPath=<path>` | Applies an ICC profile you have uploaded. `iccPath` is the file path of the `.icc` file in your Bytescale account, and `cm` must name the profile's color model. |
| `fl_force_icc` | `icc=embed` | Includes an ICC profile in the image. Bytescale leaves the profile out by default; `icc=keep` keeps the original image's own profile. |
| `fl_strip_profile` |  | Nothing to add. Bytescale converts to sRGB and removes the ICC profile by default. |
| `fl_force_strip` |  | Nothing to add. Bytescale always removes EXIF, XMP and IPTC metadata from the images it returns, and removes the ICC profile unless you set `icc`. |
| `fl_getinfo` | `f=meta`<br>`f=meta-out` | Returns information about the image as JSON. `f=meta` describes the original file and `f=meta-out` describes the result of the other parameters. |
| `dn_<dpi>` | `density=<int>` | Render a PDF or SVG at 1 to 500 DPI. The selected pages must fit within 20 million rendered pixels. |
| `fl_rasterize` |  | Nothing to add. An `/image/` URL always turns a PDF or SVG into pixels, so every parameter works on it. |

<a id="images-filters"></a>

### Color adjustments, blur and sharpen

Cloudinary applies one effect per component, and Bytescale has a parameter for each. Several Cloudinary effects have a default of 80 when the value is left out, so `e_saturation` alone means `e_saturation:80`.

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `e_brightness:<-99..100>` | `brightness=<int>` | Both multiply the brightness, on different scales. Keep negative values as they are, and divide positive values by 5: `e_brightness:50` makes the image half as bright again and becomes `brightness=10`. |
| `e_saturation:<-100..100>` | `saturation=<int>` | The same rule as brightness: keep negative values, and divide positive values by 5. `e_saturation:-100` and `saturation=-100` both remove the color. |
| `e_hue:<-100..100>` | `hue=<int>` | Bytescale takes degrees, from -180 to 180. Multiply the Cloudinary value by 1.8: `e_hue:50` becomes `hue=90`. |
| `e_recolor:<matrix>` | `rgb-matrix=<string>` | Enter the nine coefficients of a 3 × 3 RGB matrix separated by commas. Rounding can differ between encoders. |
| `e_gamma:<level>` | `gamma=<int>` | Use the same level, from -50 to 150. For example, `e_gamma:50` becomes `gamma=50`. |
| `e_red:<level>` | `red=<int>` | Use the same level, from -100 to 100. A value of 50 multiplies red by 1.5. |
| `e_green:<level>` | `green=<int>` | Use the same level, from -100 to 100. A value of 50 multiplies green by 1.5. |
| `e_blue:<level>` | `blue=<int>` | Use the same level, from -100 to 100. A value of 50 multiplies blue by 1.5. |
| `e_brightness_hsb:<level>` | `red=<int>`<br>`green=<int>`<br>`blue=<int>` | Set all three channels to the same level. For example, `e_brightness_hsb:30` becomes `red=30&green=30&blue=30`. A bare qualifier uses level 80. Bytescale limits channel gains to -100 through 100. |
| `e_pixelate` | `pixelate=100` | Pixelates the whole image. Supply the Cloudinary square size as a pixel length to change the default. Sampling can differ. |
| `e_vignette` | `vignette=20` | Applies a centered elliptical transparency mask. The edges and softness can differ from Cloudinary. |
| `e_blackwhite` | `bw-threshold=50` | Converts to black and white at the default threshold. Convert an explicit level to `bw-threshold` on the same 0 to 100 scale. The luminance calculation can differ. |
| `o_<0-100>` | `opacity=<int>` | Multiplies the base image's existing opacity. For an overlay, use `layer-opacity`. |
| `e_grayscale` | `grayscale=true` | Removes the color from the image. |
| `e_negate` | `negate=true` | Inverts the colors. |
| `e_blur:<1-2000>` | `blur=<int>` | Divide by 100: `e_blur:500` becomes `blur=5`, and a bare `e_blur` is `blur=1`. Bytescale accepts 1 to 100, so the lightest Cloudinary blurs, below 100, all become `blur=1`. |
| `e_sharpen:<1-2000>` | `sharpen=<int>` | The scales differ: Bytescale accepts 1 to 100. Adjust the value by eye. `sharpen=fast` applies a light, automatic amount. |

<a id="images-borders"></a>

### Rounded corners and borders

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `r_<px>`<br>`r_max` | `radius=<px>`<br>`radius=50pc` | Rounds the corners of the image, up to a full circle or ellipse. Put `radius` after the size, as Cloudinary rounds the resized image. Use an output format with transparency, such as `f=webp` or `f=png`, or set `bg` for the color behind the corners. |
| `r_<px>:<px>:<px>:<px>` | `radius=<px>,<px>,<px>,<px>` | Rounds each corner separately, clockwise from the top left on both. Bytescale takes one radius or four, so write out the corners that Cloudinary's two and three value forms repeat: `r_20:40` becomes `radius=20,40,20,40`. |
| `bo_<width>px_solid_<color>` | `extend=<int>&extend-color=<color>` | Adds a border of solid color around the image. On Bytescale, a border and a resize in the same step are applied in that order whichever comes first in the URL, with the border added to the resized image. |

<a id="images-overlays"></a>

### Overlays

A Cloudinary overlay spans several components: `l_<public_id>` opens the layer, the components after it resize or adjust it, and `fl_layer_apply` closes it and sets its position. In Bytescale an overlay is an image layer: the `image` parameter names the file to draw, and the layer parameters that follow it set its size, position and opacity.

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `l_<public_id>` | `image=<path>` | The file path of the overlay image in your Bytescale account, starting with `/`. Cloudinary writes the slashes of a public ID as colons here, as in `l_logos:acme`. It can be an SVG. |
| `c_scale,w_<px>`<br>`c_scale,h_<px>` | `layer-w=<int>`<br>`layer-h=<int>` | The size of the overlay, from the component after `l_`. The overlay keeps its aspect ratio inside this size. Always set one: Cloudinary draws an overlay at its original size, while Bytescale scales a layer with no size to fit the whole image. |
| `c_scale,fl_relative,w_0.5`<br>`c_scale,fl_relative,h_0.5` | `layer-w=50pc`<br>`layer-h=50pc` | Multiply the fraction by 100 and add a `pc` suffix. With `fl_relative`, the fraction uses the base image. Cloudinary layer fractions without the flag use the original overlay's size, so work those out in pixels. |
| `fl_layer_apply` |  | Nothing to add. A Bytescale layer ends at the next `image` or `text` parameter, or at the end of the URL. |
| `fl_layer_apply,g_north_west`<br>`fl_layer_apply,g_north`<br>`fl_layer_apply,g_north_east`<br>`fl_layer_apply,g_west`<br>`fl_layer_apply,g_center`<br>`fl_layer_apply,g_east`<br>`fl_layer_apply,g_south_west`<br>`fl_layer_apply,g_south`<br>`fl_layer_apply,g_south_east` | `gravity=top-left`<br>`gravity=top`<br>`gravity=top-right`<br>`gravity=left`<br>`gravity=center`<br>`gravity=right`<br>`gravity=bottom-left`<br>`gravity=bottom`<br>`gravity=bottom-right` | The overlay's position, in the same order on both sides. Both put it in the center by default. |
| `fl_layer_apply,g_north_west,x_<px>,y_<px>` | `layer-x=<int>&layer-y=<int>` | An exact position, in pixels from the top-left corner of the image. `layer-x` and `layer-y` replace `gravity`. |
| `fl_layer_apply,g_south_east,x_<px>,y_<px>` | `gravity=bottom-right&padding-right=<int>&padding-bottom=<int>` | A distance from the edge that the gravity names. Use the padding parameter for that edge: `padding-top`, `padding-right`, `padding-bottom` or `padding-left`. Padding is taken out of the layer's size, so add it to `layer-w` and `layer-h`. |
| `o_<0-100>` | `layer-opacity=<int>` | The overlay's opacity as a percentage, when `o_` is in the layer's component. |
| `a_<degrees>` | `layer-rotate=<int>` | Rotates the overlay clockwise, when `a_` is in the layer's component. Bytescale accepts 0 to 360. |
| `r_<px>`<br>`r_max` | `layer-radius=<px>`<br>`layer-radius=50pc` | Rounds the corners of an image overlay, when `r_` is in the layer's component. It has no effect on a text layer. |
| `fl_layer_apply,fl_tiled` | `repeat=true` | Repeats the overlay across the whole image, for a tiled watermark. Add `padding` to put space between the copies. |
| `e_multiply`<br>`e_screen`<br>`e_overlay` | `blend=multiply`<br>`blend=screen`<br>`blend=overlay` | How the overlay's colors mix with the image beneath it. |
| `fl_cutter` | `blend=dest-in` | Keeps the base image only where the overlay is opaque, which cuts the image to the overlay's shape. Use an output format with transparency. |
| `e_cut_out` | `blend=dest-out` | Makes the base image transparent wherever the overlay is opaque. |
| `u_<public_id>` | `image=<path>&blend=dest-over` | An underlay: the layer is drawn behind the base image, so it shows through the image's transparent areas. |

<a id="images-text"></a>

### Text

Cloudinary packs the font, size and style into one value, `l_text:<font>_<size>_<style>:<text>`. In Bytescale text is a layer: the `text` parameter holds the words, and the text and layer parameters that follow it set the font, color, size and position. Position a text layer with the same parameters as an overlay.

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `l_text:<font>_<size>:<text>` | `text=<string>` | The words to draw, URL-encoded on both. |
| `l_text:Arial_<size>:<text>` | `font-size=<int>`<br>`font-size=auto` | The units differ. Cloudinary takes pixels. Bytescale's number is on a much larger scale, typically 200 or more, so adjust it by eye. `font-size=auto` makes the text fill the box set by `layer-w` and `layer-h`. |
| `l_text:<font>_40:<text>` | `font=<path>` | Cloudinary takes the name of a built-in or Google font, or the public ID of a font you uploaded. Bytescale takes the file path of a TTF font file in your account, so upload the font you want to use. |
| `l_text:Arial_40_bold:<text>`<br>`l_text:Arial_40_600:<text>` | `font-weight=700`<br>`font-weight=600` | The font weight, as a number from 100 to 900. `bold` is 700, `light` is 300 and `thin` is 100. |
| `l_text:Arial_40_italic:<text>` | `font-style=italic` | The font style. |
| `l_text:Arial_40_strikethrough:<text>` | `text=<text>` | Wrap the text in `<s>…</s>`. Choose the corresponding Bytescale font and size. |
| `l_text:Arial_40_underline:<text>` | `underline=single` | Underlines the text. |
| `l_text:Arial_40_left:<text>`<br>`l_text:Arial_40_center:<text>`<br>`l_text:Arial_40_right:<text>` | `align=left`<br>`align=center`<br>`align=right` | How the lines of text are aligned. Cloudinary's default is `left` and Bytescale's is `center`. |
| `l_text:Arial_40_letter_spacing_<px>:<text>` | `letter-spacing=<int>` | The space between letters. Bytescale's number is on a much larger scale, so adjust it by eye. |
| `l_text:Arial_40_line_spacing_<px>:<text>` | `line-height=<int>` | The space between lines. Bytescale can increase it from the font's default, but cannot reduce it. |
| `co_<color>` | `color=<color>` | The text color. Black by default on both. |
| `c_fit,w_<px>` | `layer-w=<int>` | The width the text wraps at. |

<a id="images-pages"></a>

### PDF pages and animated images

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `pg_<range>` | `page=<int>`<br>`page-count=<int>` | A contiguous page range in TIFF output. Use `f=tiff`. For example, `pg_2-4` becomes `page=1&page-count=3`. |
| `pg_<n>` | `page=<int>` | One page of a PDF or TIFF, or one frame of an animated image. Cloudinary numbers pages from 1. Bytescale numbers them from 0, so subtract 1: `pg_3` becomes `page=2`. Both return the first page by default. |
| `f_webp,fl_awebp` | `f=webp` | Select WebP with `f_webp` or a `.webp` suffix when using this Cloudinary flag. Bytescale preserves an existing animation when encoding WebP. |
| `e_loop`<br>`e_loop:<n>` | `loop=infinite`<br>`loop=<int>` | Sets the number of extra plays when Cloudinary returns an animated GIF. Use `loop=0` to play once. |
| `dl_<milliseconds>` | `frame-delay=<int>` | Sets every output frame's delay in milliseconds for GIF and WebP. GIF rounds to 10 ms. |
| `fps_<n>` | `fps=<number>` | Caps the frame rate of an animated GIF or WebP. The animation keeps its length. |

Examples

Crop to a thumbnail and convert to WebP

Cloudinary `https://res.cloudinary.com/demo/image/upload/c_fill,h_300,w_400/f_webp/sample.jpg`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?w=400&h=300&fit=crop&crop=center&f=webp`

Fit inside 800 by 800 pixels, convert to grayscale and add a watermark in the bottom-right corner

Cloudinary `https://res.cloudinary.com/demo/image/upload/c_limit,h_800,w_800/e_grayscale/l_cloudinary_icon/c_scale,w_200/fl_layer_apply,g_south_east/sample.jpg`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?w=800&h=800&fit=shrink&grayscale=true&image=/watermark.svg&layer-w=200&gravity=bottom-right`
