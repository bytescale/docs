> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/watermark

# Add a watermark

Put your logo or some text on an image, without touching the original.

…/image/launch.jpg?image=/logo.png&layer-w=300&gravity=top-left

Original

Result

<a id="logo"></a>

## Upload your logo

Put it in the same account as your images, as a PNG or SVG with a transparent background. `image` is its file path, such as `/logo.png`. Always set `layer-w` as well: without it, the logo fills the whole image.

<a id="place"></a>

## Choose where it goes

- `gravity=top-left`  
  Right in the corner
- `gravity=bottom-right&padding=20`  
  Some space around it
- `gravity=center&layer-w=300&layer-opacity=50`  
  Large, and half see-through

Padding is part of the logo’s width: with `layer-w=120` and `padding=20`, the logo itself is 80 pixels wide.

<a id="repeat"></a>

## Cover the whole image

For previews of photos you sell, repeat the logo. `padding` sets the space between them.

- `image=/logo.png&layer-w=120&padding=30&repeat=true&layer-opacity=40`  
  Repeated in every direction
- `image=/logo.png&layer-w=120&padding=30&repeat=true&layer-opacity=40&layer-rotate=330`  
  Each one turned, by 0 to 360 degrees clockwise

<a id="text"></a>

## Use text instead

`text` takes the place of `image`, and everything above works the same way.

**`text=Preview&layer-w=300&gravity=center`**

The word “Preview”, 300 pixels wide.

**`text=Preview&layer-w=300&color=ffffff`**

The same in white. It’s black by default.

<a id="protect"></a>

## Keep the original private

Anyone can take the watermark off by editing the URL, unless you stop them. [Secure URLs](https://www.bytescale.com/docs/secure-urls.md) show how.

<a id="parameters"></a>

## Parameters

Every value and default is in the image API reference:

- [image](https://www.bytescale.com/docs/image-processing-api/reference.md#image)
- [text](https://www.bytescale.com/docs/image-processing-api/reference.md#text)
- [layer-w](https://www.bytescale.com/docs/image-processing-api/reference.md#layer-w)
- [gravity](https://www.bytescale.com/docs/image-processing-api/reference.md#gravity)
- [padding](https://www.bytescale.com/docs/image-processing-api/reference.md#padding)
- [layer-opacity](https://www.bytescale.com/docs/image-processing-api/reference.md#layer-opacity)
- [layer-rotate](https://www.bytescale.com/docs/image-processing-api/reference.md#layer-rotate)
- [repeat](https://www.bytescale.com/docs/image-processing-api/reference.md#repeat)
- [blend](https://www.bytescale.com/docs/image-processing-api/reference.md#blend)
- [color](https://www.bytescale.com/docs/image-processing-api/reference.md#color)
- [font](https://www.bytescale.com/docs/image-processing-api/reference.md#font)
