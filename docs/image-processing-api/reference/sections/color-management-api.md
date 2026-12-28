> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="color-management-api"></a>

## Color Management API

You can optionally use the Color Management API to control the color models and ICC profiles used in your output images.

By default, Bytescale converts all images to sRGB and strips ICC profiles to produce web-optimized images.

If you prefer, you can use the parameters below to retain ICC profiles, convert to alternative ICC profiles, and convert to alternative color models (such as RGB -> CMYK for printing).

<a id="cm"></a>

### cmColor Model

`cm=rgb`

Returns the image using the RGB color model (in the sRGB color space), performing a color model conversion on the input image if necessary.

Recommended for displaying images on web pages and in mobile applications.

**This is the default setting.**

`cm=cmyk`

Returns the image using the CMYK color model, performing a color model conversion on the input image if necessary.

Uses a generic CMYK color space.

Recommended for saving images to be printed.

`cm=gray`

Returns the image using the grayscale color model, performing a color model conversion on the input image if necessary.

Uses a generic grayscale color space.

`cm=keep`

Returns the image in the input image's color model (if supported by the output image format).

<a id="icc"></a>

### iccICC Color Profile

`icc=strip`

Removes the ICC profile from the output image.

Recommended for displaying images on web pages and in mobile applications. Modern browsers assume images use sRGB when no ICC profile is present, which allows images to be saved in sRGB without an embedded ICC profile to reduce file size.

**This is the default setting.**

`icc=embed`

Automatically adds an ICC profile to the output image.

The ICC profile is chosen based on the output image's color model:

- RGB & Grayscale: a web-safe sRGB ICC profile will be embedded. Adds 6KB to the image's file size.
- CMYK: the U.S. Web Coated (SWOP) v2 ICC profile will be embedded. Adds 557KB to the image's file size.

For web pages and mobile apps, we recommend using `icc=strip` and `cm=rgb` (both default values) as these result in smaller images.

`icc=keep`

Retains the ICC profile from the input image.

If the input image lacks an ICC profile, or if the input image's color model does not match the `cm` parameter, then `icc=embed` will be used.

`icc=set`

Adds the ICC profile specified by the `iccPath` parameter:

- The `iccPath` parameter must point to a valid `.icc` file in your Bytescale account and must start with a `/` character.
- The `cm` parameter must specify the color model of the ICC profile.

Only with [`iccPath`](https://www.bytescale.com/docs/image-processing-api/reference/sections/color-management-api.md#iccPath)

<a id="iccPath"></a>

### iccPathICC Color Profile Path

`iccPath=<string>`

Adds the specified ICC profile to the image:

- The `iccPath` parameter must point to a valid `.icc` file in your Bytescale account and must start with a `/` character.
- The `cm` parameter must specify the color model of the ICC profile.
