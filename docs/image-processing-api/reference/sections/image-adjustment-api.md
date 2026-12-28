> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="image-adjustment-api"></a>

## Image Adjustment API

Use the Image Adjustment API to apply adjustments and filters to the underlying image.

[Blur](https://www.bytescale.com/docs/image-processing-api/blur.md)[Black and white](https://www.bytescale.com/docs/image-processing-api/black-and-white.md)

<a id="blur"></a>

### blur

`blur=fast`

Blurs the image by an automatic amount (fastest).

`blur=<int>`

Blurs the image by the given amount.

<a id="sharpen"></a>

### sharpen

`sharpen=fast`

Sharpens the image by an automatic amount (fastest).

`sharpen=<int>`

Sharpens the image by the given amount.

<a id="brightness"></a>

### brightness

`brightness=<int>`

Adjusts the brightness (exposure) of the image. Positive values brighten the image and negative values darken it.

Note: `brightness` is multiplicative whereas `lightness` is additive.

Default: `0`

<a id="contrast"></a>

### contrast

`contrast=<int>`

Adjusts contrast around the midpoint of the sRGB color channels. Negative values reduce contrast, positive values increase it, and zero leaves it unchanged. A value of 100 doubles contrast. Transparency is preserved.

<a id="gamma"></a>

### gamma

`gamma=<int>`

Adjusts midtones while keeping the black point and the white point. Positive levels brighten and negative levels darken. Zero leaves the image unchanged. Transparency is preserved.

<a id="rgb-matrix"></a>

### rgb-matrixRGB Color Matrix

`rgb-matrix=<string>`

Mixes the red, green, and blue channels using nine comma-separated coefficients in row order. Each coefficient must be between -100 and 100. Alpha is preserved.

<a id="bw-threshold"></a>

### bw-thresholdBlack and White Threshold

`bw-threshold=<int>`

Sets each pixel to black or white based on its sRGB luminance from 0 to 100. Pixels that meet or exceed the threshold become white. Preserves transparency.

<a id="opacity"></a>

### opacityImage Opacity

`opacity=<int>`

Multiplies the current image's opacity by a percentage, to fade the image or make it semi-transparent. 100 leaves opacity unchanged and 0 makes the image invisible.

<a id="pixelate"></a>

### pixelate

`pixelate=<int>``pixelate=<number>pc`

Pixelates the whole image or animation, to create a mosaic effect or to censor it. Set the approximate block size in pixels (bare or with `px`) or as a percentage of the current frame's shorter side (suffix `pc`).

<a id="vignette"></a>

### vignette

`vignette=<int>`

Applies a centered elliptical transparency mask to the image, fading its edges. Set its softness from 0 (a hard edge) to 100.

<a id="radius"></a>

### radiusRounded Corners

`radius=<string>`

Rounds the corners of the image, making the area outside them transparent. This is like `border-radius` in CSS, and can turn a square image into a circle, for example for an avatar.

Use one radius for every corner, or four comma-separated radii in the order top-left, top-right, bottom-right, bottom-left.

Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the current image or frame's width and height. Use `50pc` for a full circle, or an ellipse if the image is not square.

Radii that are too large for the image are scaled down to fit.

Put `radius` after `w` and `h` to round the resized image. If it comes first, the corners are resized with the image.

Use an output format with transparency, such as `f=webp` or `f=png`. Other formats fill the corners with the `bg` color.

<a id="red"></a>

### red

`red=<int>`

Scales the red channel. A value of 50 multiplies red by 1.5, -100 removes red, and zero leaves red unchanged.

Default: `0`

<a id="green"></a>

### green

`green=<int>`

Scales the green channel. A value of 50 multiplies green by 1.5, -100 removes green, and zero leaves green unchanged.

Default: `0`

<a id="blue"></a>

### blue

`blue=<int>`

Scales the blue channel. A value of 50 multiplies blue by 1.5, -100 removes blue, and zero leaves blue unchanged.

Default: `0`

<a id="lightness"></a>

### lightness

`lightness=<int>`

Adjusts the lightness of the image.

Note: `brightness` is multiplicative whereas `lightness` is additive.

Default: `0`

<a id="hue"></a>

### hue

`hue=<int>`

Adjusts the hue of the image.

Default: `0`

<a id="saturation"></a>

### saturation

`saturation=<int>`

Adjusts the saturation of the image, which is the vividness (vibrance) of its colors. Use `-100` to desaturate the image.

Default: `0`

<a id="grayscale"></a>

### grayscale

`grayscale=true`

Converts the image to grayscale, also known as black and white or monochrome (removes color from the image).

<a id="negate"></a>

### negate

`negate=true`

Negates (inverts) the RGB channels, producing a "negative" of the original image.

<a id="negate-alpha"></a>

### negate-alpha

`negate-alpha=<bool>`

Negates the alpha channel in addition to the RGB channels.

Default: `false`

<a id="tint"></a>

### tint

`tint=<string>`

Tints (colorizes) the image using the provided chroma color, for example to create a sepia effect.

Image luminance is preserved.

Alpha channels (i.e. transparent parts of the image) will be unaffected by the tint.

<a id="flip"></a>

### flip

`flip=x`

Flips the image horizontally (mirrors it from left to right).

`flip=y`

Flips the image vertically (mirrors it from top to bottom).
