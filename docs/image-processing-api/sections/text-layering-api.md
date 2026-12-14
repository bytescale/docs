> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Text Layer API

Use the Text Layer API to add text overlays and watermarks.

When using the Text Layer API to add image watermarks, we recommend using the `repeat`, `blend`, `layer-opacity`, `layer-rotate` and `layer-w` parameters to repeat the text across the image.

### Text text

#### `text=<string>`

Adds text to the image. The overlayed text can be further manipulated using the [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)'s text and layer parameters.

### Text Color color

#### `color=<string>`

Sets the text color.

Requires: `text`

### Text Font font

#### `font=<string>`

Sets the font to use for the text.

To use: specify the "file path" attribute of a TTF file as the query parameter's value.

Requires: `text`

### Text Font Size font-size

#### `font-size=auto`

Automatically sets the font size, causing `text` to fill its bounding box.

If `layer-width` or `layer-height` are not provided, then the image's dimensions are used as the bounding box.

Requires: `text`

#### `font-size=<int>`

Sets the font size to a specific DPI (dots per inch).

Tip: this number may need to be large (typically 200+) for the text to be legible.

Requires: `text`

### Text Font Style font-style

#### `font-style=italic`

Sets the font style for the text.

Requires: `text`

#### `font-style=normal`

Sets the font style for the text.

Requires: `text`

#### `font-style=oblique`

Sets the font style for the text.

Requires: `text`

### Text Font Weight font-weight

#### `font-weight=<int>`

Sets the font weight for the text.

Font weights are typically between 100 and 900, in increments of 100.

Requires: `text`

### Text Justification justify

#### `justify=<bool>`

Expands the spacing between the words in multiline text to align the first and last word of each line, except for the last line, which uses the font's default spacing.

Requires: `text`

### Text Letter Spacing letter-spacing

#### `letter-spacing=<int>`

Adjusts the spacing between each letter.

Supports positive and negative values.

Tip: this number may need to be large (e.g. +/- 20000) to make a visible difference.

Requires: `text`

### Text Line Height line-height

#### `line-height=<int>`

Increases the line height from the font's default.

Decreasing the line height is not currently supported: to decrease the line height, please use a custom font with a reduced line height.

Requires: `text`

### Text Underline underline

#### `underline=double`

Underlines the text with a double line.

Requires: `text`

#### `underline=error`

Underlines the text with a single wiggly line, similar to the "spelling error" underline used by most word processing applications.

Requires: `text`

#### `underline=low`

Underlines the text with a single line (closer to the text than `single`).

Requires: `text`

#### `underline=single`

Underlines the text with a single line.

Requires: `text`

### Text Underline Color underline-color

#### `underline-color=<string>`

Sets the color to use for the `underline` parameter.

Requires: `text`
