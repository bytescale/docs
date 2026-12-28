> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="image-resizing-api"></a>

## Image Resizing API

Use the Image Resizing API to resize and automatically crop images.

[Crop to what matters](https://www.bytescale.com/docs/image-processing-api/crop.md)[Resize](https://www.bytescale.com/docs/image-processing-api/resize.md)

<a id="w"></a>

### wWidth

`w=<int>``w=<number>pc`

Width to resize the image to, to scale it to the size (dimensions) you need.

For high-density screens, such as retina displays, multiply the displayed width by the device pixel ratio (DPR).

Use bare pixels, an explicit `px` suffix, or `pc` for a percentage of the image or frame width at this step.

<a id="wp"></a>

### wpWidth (Portrait)

`wp=<int>``wp=<number>pc`

Width override parameter for portrait images.

If specified, allows you to use `w` for landscape images and `wp` for portrait images.

If not specified, then `w` will be used for all images. Accepts the same pixel and percentage units as `w`.

<a id="h"></a>

### hHeight

`h=<int>``h=<number>pc`

Height to resize the image to, to scale it to the size (dimensions) you need.

Use bare pixels, an explicit `px` suffix, or `pc` for a percentage of the image or frame height at this step.

<a id="hp"></a>

### hpHeight (Portrait)

`hp=<int>``hp=<number>pc`

Height override parameter for portrait images.

If specified, allows you to use `h` for landscape images and `hp` for portrait images.

If not specified, then `h` will be used for all images. Accepts the same pixel and percentage units as `h`.

<a id="fit"></a>

### fit

`fit=crop`

Resizes the image to the given dimensions (see: `w` and `h`), like `object-fit: cover` in CSS.

The resulting image may be cropped in one dimension to preserve the aspect ratio of the original image.

The cropped edges are determined by the `crop` parameter.

- Resulting image size: `= w x h`
- Aspect ratio preserved: **yes**
- Cropping: **yes**

`fit=enlarge`

Enlarges (upscales) the image to the given dimensions (see: `w` and `h`) but won't shrink images that already exceed the dimensions.

If enlargement occurs, the image will be enlarged until at least one dimension is equal to the given dimensions, while the other dimension will be ≤ the given dimensions.

- Resulting image size: `≥ w | ≥ h`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=enlarge-cover`

Enlarges (upscales) the image to the given dimensions (see: `w` and `h`) but won't shrink images that already exceed the dimensions.

If enlargement occurs, the resulting image's dimensions will be ≥ the given dimensions.

- Resulting image size: `≥ w & ≥ h`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=height`

Resizes the image to the given height (see: `h`).

Width will be automatically set to preserve the aspect ratio of the original image.

- Resulting image size: `= h`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=max`

Resizes the image to the given dimensions (see: `w` and `h`), like `object-fit: contain` in CSS.

The resulting image may be smaller in one dimension, while the other will match the given dimensions exactly.

- Resulting image size: `(≤ w & = h) | (= w & ≤ h)`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=min`

Resizes the image to the given dimensions (see: `w` and `h`).

The resulting image may be larger in one dimension, while the other will match the given dimensions exactly.

- Resulting image size: `(≥ w & = h) | (= w & ≥ h)`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=shrink`

Shrinks (downscales) the image to the given dimensions (see: `w` and `h`) but won't enlarge images that are already below the dimensions.

If shrinking occurs, the resulting image's dimensions will be ≤ the given dimensions.

- Resulting image size: `≤ w & ≤ h`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=shrink-cover`

Shrinks (downscales) the image to the given dimensions (see: `w` and `h`) but won't enlarge images that are already below the dimensions.

If shrinking occurs, the image will be shrunk until at least one dimension is equal to the given dimensions, while the other dimension will be ≥ the given dimensions.

- Resulting image size: `≤ w | ≤ h`
- Aspect ratio preserved: **yes**
- Cropping: **no**

`fit=stretch`

Resizes the image to the given dimensions, stretching to fit if required (see: `w` and `h`).

- Resulting image size: `= w x h`
- Aspect ratio preserved: **no**
- Cropping: **no**

`fit=width`

Resizes the image to the given width (see: `w`).

Height will be automatically set to preserve the aspect ratio of the original image.

- Resulting image size: `= w`
- Aspect ratio preserved: **yes**
- Cropping: **no**

<a id="crop"></a>

### crop

`crop=bottom`

Automatically crops to the bottom of the image.

The crop is performed by removing pixels evenly from the left and right of the image, or from the top of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

`crop=bottom-left`

Automatically crops to the bottom-left corner of the image.

The crop is performed by removing pixels from the top or right of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

`crop=bottom-right`

Automatically crops to the bottom-right corner of the image.

The crop is performed by removing pixels from the top or left of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

`crop=center`

Automatically crops to the center of the image.

The crop is performed by removing pixels evenly from both sides of one axis, while leaving the other axis uncropped.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

`crop=left`

Automatically crops to the left of the image.

The crop is performed by removing pixels evenly from the top and bottom of the image, or from the right of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

`crop=right`

Automatically crops to the right of the image.

The crop is performed by removing pixels evenly from the top and bottom of the image, or from the left of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

`crop=smart`

Automatically crops to the focal point of the image: the area with the highest luminance frequency, color saturation, and presence of skin tones, which helps to keep faces in the image.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

`crop=smart-entropy`

Automatically crops to the area of the image with the highest entropy.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

`crop=top`

Automatically crops to the top of the image.

The crop is performed by removing pixels evenly from the left and right of the image, or from the bottom of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

`crop=top-left`

Automatically crops to the top-left corner of the image.

The crop is performed by removing pixels from the bottom or right of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

`crop=top-right`

Automatically crops to the top-right corner of the image.

The crop is performed by removing pixels from the bottom or left of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

<a id="resize-filter"></a>

### resize-filterResampling Filter

`resize-filter=cubic``resize-filter=lanczos2``resize-filter=lanczos3``resize-filter=mitchell``resize-filter=nearest`

Selects the resampling filter for this resize step. Omit it to use the encoder default.
