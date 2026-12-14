> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Image Canvas API

Use the Image Canvas API to extend the output image's dimensions.

Default behavior:

- Resize parameters (e.g. `w`, `h`, `fit`, etc.) are applied to the input image first, and then the canvas is extended.
- Layer parameters (e.g. `text`, `image`, `gravity`, etc.) are applied after the canvas is extended.

Overriding this behavior:

You can override this behavior by reordering your querystring parameters and adding a `flush=true` parameter. This will cause all parameters before the `flush=true` to be applied first; all subsequent parameters will then be applied on the resulting image.

Examples:

- **Example 1:** You can specify `?extend=50&w=800&h=600&fit=crop` to resize the image to 800x600 first, and then apply a 50-pixel border, resulting in a 900x700 image.
- **Example 2:** You can specify `?extend=50&flush=true&w=800&h=600&fit=crop` to have the border applied before the resize operation, meaning the resulting image will be 800x600, with a border size that's dependent on the input image's size and aspect ratio (as the border will be resized and cropped as part of the image).

### Extend Canvas extend

#### `extend=<int>`

Adds pixels to all edges of the image.

### Extend Canvas (Color) extend-color

#### `extend-color=<string>`

The color to use for the pixels added by the `extend` parameter(s).

### Extend Canvas X extend-x

#### `extend-x=<int>`

Adds pixels to the left and right edges of the image.

### Extend Canvas Y extend-y

#### `extend-y=<int>`

Adds pixels to the top and bottom edges of the image.

### Extend Canvas Top extend-top

#### `extend-top=<int>`

Adds pixels to the top edge of the image.

### Extend Canvas Bottom extend-bottom

#### `extend-bottom=<int>`

Adds pixels to the bottom edge of the image.

### Extend Canvas Left extend-left

#### `extend-left=<int>`

Adds pixels to the left edge of the image.

### Extend Canvas Right extend-right

#### `extend-right=<int>`

Adds pixels to the right edge of the image.

### Background Color bg

#### `bg=<string>`

Sets the background color for output images that do not support transparent pixels, such as JPEGs.

This is useful when the input image has transparent pixels or when transparent pixels are introduced through transformations like rotations.

*Default:* `#ffffff`

### Background Color Forced bg-force

#### `bg-force=<bool>`

Applies the background color specified by the `bg` parameter to output images with transparency support, such as WebP, AVIF, GIF, and PNG, else transparent pixels will be retained.

*Default:* `false`

### Background Color (PDFs) bg-pdf

#### `bg-pdf=<bool>`

If `true` (default) adds the background color specified by the `bg` parameter to transparent PDFs.

If `false` preserves transparent backgrounds in PDFs (assuming the output format supports transparency).

*Default:* `true`
