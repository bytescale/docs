> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Layer API

The Layer API is the base API for the Image Layer API and Text Layer API:

Each parameter listed here can be combined with the parameters from the Image Layer API and Text Layer API to control general layer behavior.

### Layer W layer-w

#### `layer-w=<int>`

Sets the external width for the layer (i.e. the `image` or `text`).

The layer's "internal dimensions" are the bounding box for the layer's contents: the layer's contents will be resized to fit inside the layer's internal dimensions while preserving the content's aspect ratio. If the contents becomes thinner than the layer's internal width, then the contents will be x-aligned within the layer's internal width per the `align` parameter.

- Internal width = the layer's external width minus horizontal `padding` (if any).

- External width = the `layer-w` parameter (if set) else the image's width minus `layer-x` (if set).

Requires: `image` or `text`

### Layer H layer-h

#### `layer-h=<int>`

Sets the external height for the layer (i.e. the `image` or `text`).

The layer's "internal dimensions" are the bounding box for the layer's contents: the layer's contents will be resized to fit inside the layer's internal dimensions while preserving the content's aspect ratio. If the contents becomes shorter than the layer's internal height, then the contents will be y-aligned within the layer's internal height per the `valign` parameter.

- Internal height = the layer's external height minus vertical `padding` (if any).

- External height = the `layer-h` parameter (if set) else the image's height minus `layer-y` (if set).

Requires: `image` or `text`

### Gravity gravity

#### `gravity=bottom`

Automatically positions the layer to the bottom-center of the image.

Requires: `image` or `text`

#### `gravity=bottom-left`

Automatically positions the layer to the bottom-left corner of the image.

Requires: `image` or `text`

#### `gravity=bottom-right`

Automatically positions the layer to the bottom-right corner of the image.

Requires: `image` or `text`

#### `gravity=center`

Automatically positions the layer to the center of the image.

Requires: `image` or `text`

#### `gravity=left`

Automatically positions the layer to the left-center of the image.

Requires: `image` or `text`

#### `gravity=right`

Automatically positions the layer to the right-center of the image.

Requires: `image` or `text`

#### `gravity=top`

Automatically positions the layer to the top-center of the image.

Requires: `image` or `text`

#### `gravity=top-left`

Automatically positions the layer to the top-left corner of the image.

Requires: `image` or `text`

#### `gravity=top-right`

Automatically positions the layer to the top-right corner of the image.

Requires: `image` or `text`

### Layer X layer-x

#### `layer-x=<int>`

Sets the X position for the `image` or `text`.

Requires: `image` or `text`

### Layer Y layer-y

#### `layer-y=<int>`

Sets the Y position for the `image` or `text`.

Requires: `image` or `text`

### Layer Opacity layer-opacity

#### `layer-opacity=<int>`

Sets the opacity for the `image` or `text`.

**Tip:** this parameter is useful for adding text and/or image watermarks.

Requires: `image` or `text`

### Layer Repeat repeat

#### `repeat=<bool>`

Repeats the layer infinitely on both axis.

No spacing is added between repetitions.

**To add spacing:** use the `padding` parameter to add internal spacing to the layer.

**Tip:** this parameter is useful for adding text and/or image watermarks.

Requires: `image` or `text`

### Layer Rotation layer-rotate

#### `layer-rotate=<int>`

Rotates the `image` or `text` by the given degrees.

**Tip:** this parameter is useful for adding text and/or image watermarks.

Requires: `image` or `text`

### Layer Horizontal Alignment align

#### `align=center`

Horizontal alignment of the `image` or `text` within the layer's internal width dimension.

- External width dimension = the `layer-w` parameter (if set) else the image's width minus `layer-x` (if set).

- Internal width dimension = the layer's external width dimension (above) minus horizontal `padding` (if any).

Requires: `image` or `text`

#### `align=left`

Horizontal alignment of the `image` or `text` within the layer's internal width dimension.

- External width dimension = the `layer-w` parameter (if set) else the image's width minus `layer-x` (if set).

- Internal width dimension = the layer's external width dimension (above) minus horizontal `padding` (if any).

Requires: `image` or `text`

#### `align=right`

Horizontal alignment of the `image` or `text` within the layer's internal width dimension.

- External width dimension = the `layer-w` parameter (if set) else the image's width minus `layer-x` (if set).

- Internal width dimension = the layer's external width dimension (above) minus horizontal `padding` (if any).

Requires: `image` or `text`

### Layer Vertical Alignment valign

#### `valign=bottom`

Vertical alignment of the `image` or `text` within the layer's internal height dimension.

- External height dimension = the `layer-h` parameter (if set) else the image's height minus `layer-y` (if set).

- Internal height dimension = the layer's external height dimension (above) minus vertical `padding` (if any).

Requires: `image` or `text`

#### `valign=center`

Vertical alignment of the `image` or `text` within the layer's internal height dimension.

- External height dimension = the `layer-h` parameter (if set) else the image's height minus `layer-y` (if set).

- Internal height dimension = the layer's external height dimension (above) minus vertical `padding` (if any).

Requires: `image` or `text`

#### `valign=top`

Vertical alignment of the `image` or `text` within the layer's internal height dimension.

- External height dimension = the `layer-h` parameter (if set) else the image's height minus `layer-y` (if set).

- Internal height dimension = the layer's external height dimension (above) minus vertical `padding` (if any).

Requires: `image` or `text`

### Layer Padding padding

#### `padding=<int>`

Sets the padding for the `image` or `text`.

Requires: `image` or `text`

### Layer Padding X padding-x

#### `padding-x=<int>`

Sets the horizontal (left and right) padding for the `image` or `text`.

Requires: `image` or `text`

### Layer Padding Y padding-y

#### `padding-y=<int>`

Sets the vertical (top and bottom) padding for the `image` or `text`.

Requires: `image` or `text`

### Layer Padding Top padding-top

#### `padding-top=<int>`

Sets the top padding for the `image` or `text`.

Requires: `image` or `text`

### Layer Padding Bottom padding-bottom

#### `padding-bottom=<int>`

Sets the bottom padding for the `image` or `text`.

Requires: `image` or `text`

### Layer Padding Left padding-left

#### `padding-left=<int>`

Sets the left padding for the `image` or `text`.

Requires: `image` or `text`

### Layer Padding Right padding-right

#### `padding-right=<int>`

Sets the right padding for the `image` or `text`.

Requires: `image` or `text`

### Layer Blend Mode blend

#### `blend=add`

Renders the sum of each pixel.

Requires: `image` or `text`

#### `blend=color-burn`

Renders the layer over the base image.

Darkens the layer's color by a factor depending on the base layer's color.

Requires: `image` or `text`

#### `blend=color-dodge`

Renders the layer over the base image.

Brightens the layer's color by a factor depending on the base layer's color.

Requires: `image` or `text`

#### `blend=darken`

Renders the layer over the base image.

Intersecting pixels are mixed using the darkest color component from each layer.

Requires: `image` or `text`

#### `blend=dest-atop`

Renders the base image over the layer.

Uses the layer's alpha channel for the base image's alpha channel.

Opposite of `source-atop`.

Requires: `image` or `text`

#### `blend=dest-in`

Renders the base image only.

The layer's alpha channel is used as a mask for the base image.

Opposite of `source-in`.

Requires: `image` or `text`

#### `blend=dest-out`

Renders the base image only.

The layer's alpha channel is used as an inverse mask for the base image.

Opposite of `source-out`.

Requires: `image` or `text`

#### `blend=dest-over`

Renders the base image over the layer.

Opposite of `source-over`.

Requires: `image` or `text`

#### `blend=difference`

Renders the difference of the two images.

Requires: `image` or `text`

#### `blend=exclusion`

Renders the difference of the two images (with a lower contrast than the `difference` blend mode).

Requires: `image` or `text`

#### `blend=hard-light`

Renders the layer over the base image.

Intersecting pixels are blended with `multiply` or `screen`, depending on the lightness of the base image's colors.

Requires: `image` or `text`

#### `blend=lighten`

Renders the layer over the base image.

Intersecting pixels are mixed using the lightest color component from each layer.

Requires: `image` or `text`

#### `blend=multiply`

Renders the layer over the base image.

Intersecting pixels will be as dark as, or darker than, the original pixels from each.

Requires: `image` or `text`

#### `blend=overlay`

Renders the layer over the base image.

Intersecting pixels are blended with `multiply` or `screen`, depending on the lightness of the layer's colors.

Requires: `image` or `text`

#### `blend=saturate`

Renders the base image over the layer.

Darkens the layer per the layer's alpha channel (0% alpha = 100% darkness applied, 100% alpha = 0% darkness applied).

Requires: `image` or `text`

#### `blend=screen`

Renders the layer over the base image.

Intersecting pixels will be as light as, or lighter than, the original pixels from each.

Requires: `image` or `text`

#### `blend=soft-light`

Renders the layer over the base image.

Intersecting pixels are blended with `darken` or `lighten`, depending on the lightness of the base image's colors.

Requires: `image` or `text`

#### `blend=source-atop`

Renders the layer over the base image.

Uses the base image's alpha channel for the layer's alpha channel.

Requires: `image` or `text`

#### `blend=source-in`

Renders the layer only.

The base image's alpha channel is used as a mask for the layer.

Requires: `image` or `text`

#### `blend=source-out`

Renders the layer only.

The base image's alpha channel is used as an inverse mask for the layer.

Requires: `image` or `text`

#### `blend=source-over`

Renders the layer over the base image.

**Default blend mode.**

Requires: `image` or `text`

#### `blend=xor`

Performs a XOR of the alpha channels between both layers.

Requires: `image` or `text`

### Layer Premultiply Base premultiply

#### `premultiply=<bool>`

Set to `true` to disable pre-multiplication of the base image.

Requires: `image` or `text`
