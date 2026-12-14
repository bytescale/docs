> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Image Resizing API

Use the Image Resizing API to resize and automatically crop images.

### Width w

#### `w=<int>`

Width to resize the image to (in pixels).

### Width (Portrait) wp

#### `wp=<int>`

Width override parameter for portrait images.

If specified, allows you to use `w` for landscape images and `wp` for portrait images.

If not specified, then `w` will be used for all images.

### Height h

#### `h=<int>`

Height to resize the image to (in pixels).

### Height (Portrait) hp

#### `hp=<int>`

Height override parameter for portrait images.

If specified, allows you to use `h` for landscape images and `hp` for portrait images.

If not specified, then `h` will be used for all images.

### Fit fit

#### `fit=crop`

Resizes the image to the given dimensions (see: `w` and `h`).

The resulting image may be cropped in one dimension to preserve the aspect ratio of the original image.

The cropped edges are determined by the `crop` parameter.

- Resulting image size: `= w x h`

- Aspect ratio preserved: **yes**

- Cropping: **yes**

#### `fit=enlarge`

Enlarges the image to the given dimensions (see: `w` and `h`) but won't shrink images that already exceed the dimensions.

If enlargement occurs, the image will be enlarged until at least one dimension is equal to the given dimensions, while the other dimension will be ≤ the given dimensions.

- Resulting image size: `≥ w | ≥ h`

- Aspect ratio preserved: **yes**

- Cropping: **no**

#### `fit=enlarge-cover`

Enlarges the image to the given dimensions (see: `w` and `h`) but won't shrink images that already exceed the dimensions.

If enlargement occurs, the resulting image's dimensions will be ≥ the given dimensions.

- Resulting image size: `≥ w & ≥ h`

- Aspect ratio preserved: **yes**

- Cropping: **no**

#### `fit=height`

Resizes the image to the given height (see: `h`).

Width will be automatically set to preserve the aspect ratio of the original image.

- Resulting image size: `= h`

- Aspect ratio preserved: **yes**

- Cropping: **no**

#### `fit=max`

Resizes the image to the given dimensions (see: `w` and `h`).

The resulting image may be smaller in one dimension, while the other will match the given dimensions exactly.

- Resulting image size: `(≤ w & = h) | (= w & ≤ h)`

- Aspect ratio preserved: **yes**

- Cropping: **no**

#### `fit=min`

Resizes the image to the given dimensions (see: `w` and `h`).

The resulting image may be larger in one dimension, while the other will match the given dimensions exactly.

- Resulting image size: `(≥ w & = h) | (= w & ≥ h)`

- Aspect ratio preserved: **yes**

- Cropping: **no**

#### `fit=shrink`

Shrinks the image to the given dimensions (see: `w` and `h`) but won't enlarge images that are already below the dimensions.

If shrinking occurs, the resulting image's dimensions will be ≤ the given dimensions.

- Resulting image size: `≤ w & ≤ h`

- Aspect ratio preserved: **yes**

- Cropping: **no**

#### `fit=shrink-cover`

Shrinks the image to the given dimensions (see: `w` and `h`) but won't enlarge images that are already below the dimensions.

If shrinking occurs, the image will be shrunk until at least one dimension is equal to the given dimensions, while the other dimension will be ≥ the given dimensions.

- Resulting image size: `≤ w | ≤ h`

- Aspect ratio preserved: **yes**

- Cropping: **no**

#### `fit=stretch`

Resizes the image to the given dimensions, stretching to fit if required (see: `w` and `h`).

- Resulting image size: `= w x h`

- Aspect ratio preserved: **no**

- Cropping: **no**

#### `fit=width`

Resizes the image to the given width (see: `w`).

Height will be automatically set to preserve the aspect ratio of the original image.

- Resulting image size: `= w`

- Aspect ratio preserved: **yes**

- Cropping: **no**

### Crop crop

#### `crop=bottom`

Automatically crops to the bottom of the image.

The crop is performed by removing pixels evenly from the left and right of the image, or from the top of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

#### `crop=bottom-left`

Automatically crops to the bottom-left corner of the image.

The crop is performed by removing pixels from the top or right of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

#### `crop=bottom-right`

Automatically crops to the bottom-right corner of the image.

The crop is performed by removing pixels from the top or left of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

#### `crop=center`

Automatically crops to the center of the image.

The crop is performed by removing pixels evenly from both sides of one axis, while leaving the other axis uncropped.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

#### `crop=left`

Automatically crops to the left of the image.

The crop is performed by removing pixels evenly from the top and bottom of the image, or from the right of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

#### `crop=right`

Automatically crops to the right of the image.

The crop is performed by removing pixels evenly from the top and bottom of the image, or from the left of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

#### `crop=smart`

Automatically crops to the area of the image with the highest luminance frequency, color saturation, and presence of skin tones.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

#### `crop=smart-entropy`

Automatically crops to the area of the image with the highest entropy.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

#### `crop=top`

Automatically crops to the top of the image.

The crop is performed by removing pixels evenly from the left and right of the image, or from the bottom of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

#### `crop=top-left`

Automatically crops to the top-left corner of the image.

The crop is performed by removing pixels from the bottom or right of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.

#### `crop=top-right`

Automatically crops to the top-right corner of the image.

The crop is performed by removing pixels from the bottom or left of the image, but never both.

To use this parameter, you must set `fit=crop` or leave `fit` unspecified.

For manual cropping: use `crop-x`, `crop-y`, `crop-w` and `crop-h` instead of `crop`.
