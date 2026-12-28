> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="image-cropping-api"></a>

## Image Cropping API

Use the Image Cropping API to manually crop images to a specific region.

[Crop to what matters](https://www.bytescale.com/docs/image-processing-api/crop.md)

<a id="crop-x"></a>

### crop-xOnly with `crop-y` and `crop-h` and `crop-w`

`crop-x=<int>``crop-x=<number>pc`

The X position of a manual crop, in pixels or as a percentage of the horizontal space remaining after sizing it. For example, `50px` offsets the crop by 50 pixels, and `50pc` centers it horizontally.

<a id="crop-y"></a>

### crop-yOnly with `crop-x` and `crop-h` and `crop-w`

`crop-y=<int>``crop-y=<number>pc`

The Y position of a manual crop, in pixels or as a percentage of the vertical space remaining after sizing it.

<a id="crop-w"></a>

### crop-wOnly with `crop-h` and `crop-x` and `crop-y`

`crop-w=<int>``crop-w=<number>pc`

The width of a manual crop. For example, `50pc` takes half the image width at the crop step.

<a id="crop-h"></a>

### crop-hOnly with `crop-w` and `crop-x` and `crop-y`

`crop-h=<int>``crop-h=<number>pc`

The height of a manual crop. For example, `50pc` takes half the image height at the crop step.

<a id="crop-ratio"></a>

### crop-ratioCrop to Aspect Ratio

`crop-ratio=<string>`

Crops the image to an aspect ratio (its width-to-height ratio), such as a square, keeping the largest area that fits in the center of the image. Does not resize it. Use two positive numbers separated by a colon, such as `16:9`, or `1:1` for a square. The ratio must be between 1:100 and 100:1.

To crop to a size in pixels, use `w` and `h` with `fit=crop` instead.

<a id="trim"></a>

### trimTrim Edges

`trim=<int>`

Removes borders similar to the top-left pixel, such as whitespace around a product, or fully transparent edges. Set the color tolerance from 0 to 100. Applies to a single image or a selected page. The input to this step must be at most 20 million pixels.
