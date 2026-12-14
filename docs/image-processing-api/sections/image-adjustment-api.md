> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Image Adjustment API

Use the Image Adjustment API to apply adjustments and filters to the underlying image.

### Blur blur

#### `blur=fast`

Blurs the image by an automatic amount (fastest).

#### `blur=<int>`

Blurs the image by the given amount.

### Sharpen sharpen

#### `sharpen=fast`

Sharpens the image by an automatic amount (fastest).

#### `sharpen=<int>`

Sharpens the image by the given amount.

### Brightness brightness

#### `brightness=<int>`

Adjusts the brightness of the image.

Note: `brightness` is multiplicative whereas `lightness` is additive.

### Lightness lightness

#### `lightness=<int>`

Adjusts the lightness of the image.

Note: `brightness` is multiplicative whereas `lightness` is additive.

### Hue hue

#### `hue=<int>`

Adjusts the hue of the image.

### Saturation saturation

#### `saturation=<int>`

Adjusts the saturation of the image.

### Grayscale grayscale

#### `grayscale=true`

Converts the image to grayscale (removes color from the image).

### Negate negate

#### `negate=true`

Negates the RGB channels, producing a "negative" of the original image.

### Negate Alpha negate-alpha

#### `negate-alpha=<bool>`

Negates the alpha channel in addition to the RGB channels.

### Tint tint

#### `tint=<string>`

Tints the image using the provided chroma color.

Image luminance is preserved.

Alpha channels (i.e. transparent parts of the image) will be unaffected by the tint.

### Flip flip

#### `flip=x`

Flips the image horizontally.

#### `flip=y`

Flips the image vertically.
