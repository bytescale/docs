> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="image-layering-api"></a>

## Image Layer API

Use the Image Layer API to add image overlays and watermarks.

When using the Image Layer API to add image watermarks, we recommend using the `repeat`, `blend`, `layer-opacity`, `layer-rotate` and `layer-w` parameters to repeat the image across the canvas.

[Add a watermark](https://www.bytescale.com/docs/image-processing-api/watermark.md)

<a id="image"></a>

### image

`image=<string>`

Overlays an image or SVG on top of the image, such as a logo or watermark.

Set this parameter to the file path of the image or SVG to overlay.

<a id="rect"></a>

### rectSolid Rectangle

`rect=<string>`

Draws a solid color box (rectangle) over the image using `color,width,height,x,y`. Use a six- or eight-digit hex color. Dimensions and offsets accept bare pixels, explicit `px`, or `pc` for percentages. Percentage dimensions use the current image or frame. Percentage offsets use the space left over after sizing the rectangle. A rectangle extending past an edge is clipped to the image.
