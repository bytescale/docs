> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="layering-api"></a>

## Layer API

The Layer API is the base API for the Image Layer API and Text Layer API:

Each parameter listed here can be combined with the parameters from the Image Layer API and Text Layer API to control general layer behavior.

[Add a watermark](https://www.bytescale.com/docs/image-processing-api/watermark.md)

<a id="layer-w"></a>

### layer-wOnly with `image` or `text`

`layer-w=<int>``layer-w=<number>pc`

Sets the external width for the layer (i.e. the `image` or `text`).

The layer's "internal dimensions" are the bounding box for the layer's contents: the layer's contents will be resized to fit inside the layer's internal dimensions while preserving the content's aspect ratio. If the contents becomes thinner than the layer's internal width, then the contents will be x-aligned within the layer's internal width per the `align` parameter.

- Internal width = the layer's external width minus horizontal `padding` (if any).
- External width = the `layer-w` parameter (if set) else the image's width minus `layer-x` (if set). Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the current image or frame width.

<a id="layer-h"></a>

### layer-hOnly with `image` or `text`

`layer-h=<int>``layer-h=<number>pc`

Sets the external height for the layer (i.e. the `image` or `text`).

The layer's "internal dimensions" are the bounding box for the layer's contents: the layer's contents will be resized to fit inside the layer's internal dimensions while preserving the content's aspect ratio. If the contents becomes shorter than the layer's internal height, then the contents will be y-aligned within the layer's internal height per the `valign` parameter.

- Internal height = the layer's external height minus vertical `padding` (if any).
- External height = the `layer-h` parameter (if set) else the image's height minus `layer-y` (if set). Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the current image or frame height.

<a id="gravity"></a>

### gravityOnly with `image` or `text`

`gravity=bottom`

Automatically positions the layer to the bottom-center of the image.

`gravity=bottom-left`

Automatically positions the layer to the bottom-left corner of the image.

`gravity=bottom-right`

Automatically positions the layer to the bottom-right corner of the image.

`gravity=center`

Automatically positions the layer to the center of the image.

`gravity=left`

Automatically positions the layer to the left-center of the image.

`gravity=right`

Automatically positions the layer to the right-center of the image.

`gravity=top`

Automatically positions the layer to the top-center of the image.

`gravity=top-left`

Automatically positions the layer to the top-left corner of the image.

`gravity=top-right`

Automatically positions the layer to the top-right corner of the image.

<a id="layer-x"></a>

### layer-xOnly with `image` or `text`

`layer-x=<int>``layer-x=<number>pc`

Sets the X position (horizontal offset) for the `image` or `text`. Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the horizontal space left after sizing the layer.

<a id="layer-y"></a>

### layer-yOnly with `image` or `text`

`layer-y=<int>``layer-y=<number>pc`

Sets the Y position (vertical offset) for the `image` or `text`. Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the vertical space left after sizing the layer.

<a id="layer-opacity"></a>

### layer-opacityOnly with `image` or `text`

`layer-opacity=<int>`

Sets the opacity for the `image` or `text`.

**Tip:** this parameter is useful for adding text and/or image watermarks.

Default: `100`

<a id="layer-radius"></a>

### layer-radiusLayer Rounded CornersOnly with `image`

`layer-radius=<string>`

Rounds the corners of the `image`. Use one radius for every corner, or four comma-separated radii in the order top-left, top-right, bottom-right, bottom-left.

Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the layer image's width and height, after it has been resized to fit the layer. Use `50pc` for a full circle, or an ellipse if the layer image is not square.

Radii that are too large for the layer image are scaled down to fit.

<a id="repeat"></a>

### repeatLayer RepeatOnly with `image` or `text`

`repeat=<bool>`

Repeats (tiles) the layer infinitely on both axes, to create a pattern.

No spacing is added between repetitions.

**To add spacing:** use the `padding` parameter to add internal spacing to the layer.

**Tip:** this parameter is useful for adding text and/or image watermarks.

Default: `false`

<a id="layer-rotate"></a>

### layer-rotateLayer RotationOnly with `image` or `text`

`layer-rotate=<int>`

Rotates the `image` or `text` by the given degrees.

**Tip:** this parameter is useful for adding text and/or image watermarks.

Default: `0`

<a id="align"></a>

### alignLayer Horizontal AlignmentOnly with `image` or `text`

`align=center``align=left``align=right`

Horizontal alignment of the `image` or `text` within the layer's internal width dimension.

- External width dimension = the `layer-w` parameter (if set) else the image's width minus `layer-x` (if set).
- Internal width dimension = the layer's external width dimension (above) minus horizontal `padding` (if any).

<a id="valign"></a>

### valignLayer Vertical AlignmentOnly with `image` or `text`

`valign=bottom``valign=center``valign=top`

Vertical alignment of the `image` or `text` within the layer's internal height dimension.

- External height dimension = the `layer-h` parameter (if set) else the image's height minus `layer-y` (if set).
- Internal height dimension = the layer's external height dimension (above) minus vertical `padding` (if any).

<a id="padding"></a>

### paddingLayer PaddingOnly with `image` or `text`

`padding=<int>``padding=<number>pc`

Sets the padding for the `image` or `text`. Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the layer box’s shorter side.

<a id="padding-x"></a>

### padding-xLayer Padding XOnly with `image` or `text`

`padding-x=<int>``padding-x=<number>pc`

Sets the horizontal (left and right) padding for the `image` or `text`. Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the layer box’s width.

<a id="padding-y"></a>

### padding-yLayer Padding YOnly with `image` or `text`

`padding-y=<int>``padding-y=<number>pc`

Sets the vertical (top and bottom) padding for the `image` or `text`. Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the layer box’s height.

<a id="padding-top"></a>

### padding-topLayer Padding TopOnly with `image` or `text`

`padding-top=<int>``padding-top=<number>pc`

Sets the top padding for the `image` or `text`. Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the layer box’s height.

<a id="padding-bottom"></a>

### padding-bottomLayer Padding BottomOnly with `image` or `text`

`padding-bottom=<int>``padding-bottom=<number>pc`

Sets the bottom padding for the `image` or `text`. Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the layer box’s height.

<a id="padding-left"></a>

### padding-leftLayer Padding LeftOnly with `image` or `text`

`padding-left=<int>``padding-left=<number>pc`

Sets the left padding for the `image` or `text`. Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the layer box’s width.

<a id="padding-right"></a>

### padding-rightLayer Padding RightOnly with `image` or `text`

`padding-right=<int>``padding-right=<number>pc`

Sets the right padding for the `image` or `text`. Use pixels (bare or with a `px` suffix), or `pc` for a percentage of the layer box’s width.

<a id="blend"></a>

### blendLayer Blend ModeOnly with `image` or `text`

`blend=add`

Renders the sum of each pixel.

`blend=color-burn`

Renders the layer over the base image.

Darkens the layer's color by a factor depending on the base layer's color.

`blend=color-dodge`

Renders the layer over the base image.

Brightens the layer's color by a factor depending on the base layer's color.

`blend=darken`

Renders the layer over the base image.

Intersecting pixels are mixed using the darkest color component from each layer.

`blend=dest-atop`

Renders the base image over the layer.

Uses the layer's alpha channel for the base image's alpha channel.

Opposite of `source-atop`.

`blend=dest-in`

Renders the base image only.

The layer's alpha channel is used as a mask for the base image.

Opposite of `source-in`.

`blend=dest-out`

Renders the base image only.

The layer's alpha channel is used as an inverse mask for the base image.

Opposite of `source-out`.

`blend=dest-over`

Renders the base image over the layer.

Opposite of `source-over`.

`blend=difference`

Renders the difference of the two images.

`blend=exclusion`

Renders the difference of the two images (with a lower contrast than the `difference` blend mode).

`blend=hard-light`

Renders the layer over the base image.

Intersecting pixels are blended with `multiply` or `screen`, depending on the lightness of the base image's colors.

`blend=lighten`

Renders the layer over the base image.

Intersecting pixels are mixed using the lightest color component from each layer.

`blend=multiply`

Renders the layer over the base image.

Intersecting pixels will be as dark as, or darker than, the original pixels from each.

`blend=overlay`

Renders the layer over the base image.

Intersecting pixels are blended with `multiply` or `screen`, depending on the lightness of the layer's colors.

`blend=saturate`

Renders the base image over the layer.

Darkens the layer per the layer's alpha channel (0% alpha = 100% darkness applied, 100% alpha = 0% darkness applied).

`blend=screen`

Renders the layer over the base image.

Intersecting pixels will be as light as, or lighter than, the original pixels from each.

`blend=soft-light`

Renders the layer over the base image.

Intersecting pixels are blended with `darken` or `lighten`, depending on the lightness of the base image's colors.

`blend=source-atop`

Renders the layer over the base image.

Uses the base image's alpha channel for the layer's alpha channel.

`blend=source-in`

Renders the layer only.

The base image's alpha channel is used as a mask for the layer.

`blend=source-out`

Renders the layer only.

The base image's alpha channel is used as an inverse mask for the layer.

`blend=source-over`

Renders the layer over the base image.

**Default blend mode.**

`blend=xor`

Performs a XOR of the alpha channels between both layers.

<a id="premultiply"></a>

### premultiplyLayer Premultiply BaseOnly with `image` or `text`

`premultiply=<bool>`

Set to `true` to disable pre-multiplication of the base image.

Default: `true`
