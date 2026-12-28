> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="text-layering-api"></a>

## Text Layer API

Use the Text Layer API to add text overlays and watermarks.

When using the Text Layer API to add image watermarks, we recommend using the `repeat`, `blend`, `layer-opacity`, `layer-rotate` and `layer-w` parameters to repeat the text across the image.

[Add a watermark](https://www.bytescale.com/docs/image-processing-api/watermark.md)

<a id="text"></a>

### text

`text=<string>`

Adds a text overlay to the image, such as a caption or watermark.

The text can be further manipulated using the Image Processing API's text and layer parameters.

<a id="color"></a>

### colorText ColorOnly with `text`

`color=<string>`

Sets the text color (font color).

Default: `#000000`

<a id="font"></a>

### fontText FontOnly with `text`

`font=<string>`

Sets the font (font family) to use for the text.

To use: specify the "file path" attribute of a TTF file as the query parameter's value.

<a id="font-size"></a>

### font-sizeText Font SizeOnly with `text`

`font-size=auto`

Automatically sets the font size, causing `text` to fill its bounding box.

If `layer-width` or `layer-height` are not provided, then the image's dimensions are used as the bounding box.

`font-size=<int>`

Sets the font size to a specific DPI (dots per inch).

Tip: this number may need to be large (typically 200+) for the text to be legible.

<a id="font-style"></a>

### font-styleText Font StyleOnly with `text`

`font-style=italic``font-style=normal``font-style=oblique`

Sets the font style for the text.

<a id="font-weight"></a>

### font-weightText Font WeightOnly with `text`

`font-weight=<int>`

Sets the font weight for the text.

Font weights are typically between 100 and 900, in increments of 100. For example, use `400` for normal text and `700` for bold text.

Default: `400`

<a id="justify"></a>

### justifyText JustificationOnly with `text`

`justify=<bool>`

Expands the spacing between the words in multiline text to align the first and last word of each line, except for the last line, which uses the font's default spacing.

<a id="letter-spacing"></a>

### letter-spacingText Letter SpacingOnly with `text`

`letter-spacing=<int>`

Adjusts the spacing between each letter.

Supports positive and negative values.

Tip: this number may need to be large (e.g. +/- 20000) to make a visible difference.

Default: `0`

<a id="line-height"></a>

### line-heightText Line HeightOnly with `text`

`line-height=<int>`

Increases the line height (line spacing) from the font's default.

Decreasing the line height is not currently supported: to decrease the line height, please use a custom font with a reduced line height.

<a id="underline"></a>

### underlineText UnderlineOnly with `text`

`underline=double`

Underlines the text with a double line.

`underline=error`

Underlines the text with a single wiggly line, similar to the "spelling error" underline used by most word processing applications.

`underline=low`

Underlines the text with a single line (closer to the text than `single`).

`underline=single`

Underlines the text with a single line.

<a id="underline-color"></a>

### underline-colorText Underline ColorOnly with `text`

`underline-color=<string>`

Sets the color to use for the `underline` parameter.
