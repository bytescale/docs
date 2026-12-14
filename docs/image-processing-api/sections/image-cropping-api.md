> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Image Cropping API

Use the Image Cropping API to manually crop images to a specific region.

### Crop X crop-x

#### `crop-x=<int>`

The X position within the image to crop from.

Requires: `crop-y`, `crop-h`, `crop-w`

### Crop Y crop-y

#### `crop-y=<int>`

The Y position within the image to crop from.

Requires: `crop-x`, `crop-h`, `crop-w`

### Crop W crop-w

#### `crop-w=<int>`

The width of the crop area.

Requires: `crop-h`, `crop-x`, `crop-y`

### Crop H crop-h

#### `crop-h=<int>`

The height of the crop area.

Requires: `crop-w`, `crop-x`, `crop-y`
