> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="image-canvas-api"></a>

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

<a id="extend"></a>

### extendExtend Canvas

`extend=<int>``extend=<number>pc`

Adds pixels to all edges of the image, to create a border, margin or padding. Set the color using `extend-color`.

Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the shorter side of the current image or frame.

<a id="pad-ratio"></a>

### pad-ratioPad to Aspect Ratio

`pad-ratio=<string>`

Centers the whole image on a canvas with the requested width-to-height ratio. Adds padding (letterboxing) without scaling or cropping. Use two positive numbers separated by a colon, such as 16:9. The result of adding padding must fit within 20 million pixels across the selected pages. The padding uses the `bg` color, which defaults to white.

<a id="extend-color"></a>

### extend-colorExtend Canvas (Color)

`extend-color=<string>`

The color to use for the pixels added by the `extend` parameter(s), such as the border color.

Default: `#00000000`

<a id="extend-x"></a>

### extend-xExtend Canvas X

`extend-x=<int>``extend-x=<number>pc`

Adds pixels to the left and right edges of the image. Use pixels (bare or with `px`), or `pc` for a percentage of the current image or frame width.

<a id="extend-y"></a>

### extend-yExtend Canvas Y

`extend-y=<int>``extend-y=<number>pc`

Adds pixels to the top and bottom edges of the image. Use pixels (bare or with `px`), or `pc` for a percentage of the current image or frame height.

<a id="extend-top"></a>

### extend-topExtend Canvas Top

`extend-top=<int>``extend-top=<number>pc`

Adds pixels to the top edge of the image. Use pixels (bare or with `px`), or `pc` for a percentage of the current image or frame height.

<a id="extend-bottom"></a>

### extend-bottomExtend Canvas Bottom

`extend-bottom=<int>``extend-bottom=<number>pc`

Adds pixels to the bottom edge of the image. Use pixels (bare or with `px`), or `pc` for a percentage of the current image or frame height.

<a id="extend-left"></a>

### extend-leftExtend Canvas Left

`extend-left=<int>``extend-left=<number>pc`

Adds pixels to the left edge of the image. Use pixels (bare or with `px`), or `pc` for a percentage of the current image or frame width.

<a id="extend-right"></a>

### extend-rightExtend Canvas Right

`extend-right=<int>``extend-right=<number>pc`

Adds pixels to the right edge of the image. Use pixels (bare or with `px`), or `pc` for a percentage of the current image or frame width.

<a id="bg"></a>

### bgBackground Color

`bg=<string>`

Sets the background color for output images that do not support transparency (transparent pixels), such as JPEGs.

This is useful when the input image has transparent pixels or when transparent pixels are introduced through transformations like rotations.

Default: #ffffff

<a id="bg-force"></a>

### bg-forceBackground Color Forced

`bg-force=<bool>`

Applies the background color specified by the `bg` parameter to output images with transparency support, such as WebP, AVIF, GIF, and PNG, else transparent pixels will be retained.

Default: false

<a id="bg-pdf"></a>

### bg-pdfBackground Color (PDFs)

`bg-pdf=<bool>`

If `true` (default) adds the background color specified by the `bg` parameter to transparent PDFs.

If `false` preserves transparent backgrounds in PDFs (assuming the output format supports transparency).

Default: true
