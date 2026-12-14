> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Image Layer API

Use the Image Layer API to add image overlays and watermarks.

When using the Image Layer API to add image watermarks, we recommend using the `repeat`, `blend`, `layer-opacity`, `layer-rotate` and `layer-w` parameters to repeat the image across the canvas.

### Image image

#### `image=<string>`

Renders another image or SVG over the image.

To use: specify the "file path" attribute of another image Applies the trim specified by `ts` and/or \`te\`as the query parameter's value.
