> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/resize

# Resize images

Ask for a width, a height or both, and get an image that fits.

…/image/launch.jpg?w=800

Original

Result

<a id="size"></a>

## Set a size

Sizes are in pixels. The image keeps its proportions, and is never cropped unless you ask for it.

- `w=800`  
  800 wide, as high as it needs to be
- `h=300`  
  300 high, as wide as it needs to be
- `w=600&h=600`  
  Fits inside 600 × 600

<a id="fit"></a>

## Choose how it fits

When you set both a width and a height, `fit` decides what happens if the image has another shape:

![A rocket lifting off](https://assets.bytescale.com/website/237164fc950123fabc30234ebb12c08c.webp)

`fit=crop`  
Fills the size and trims the rest

![A rocket lifting off](https://assets.bytescale.com/website/237164fc950123fabc30234ebb12c08c.webp)

`fit=max`  
Keeps the whole image

![A rocket lifting off](https://assets.bytescale.com/website/237164fc950123fabc30234ebb12c08c.webp)

`fit=stretch`  
Ignores the image’s shape

There are ten ways to fit an image. [See them all](https://www.bytescale.com/docs/image-processing-api/reference.md#fit).

<a id="small-originals"></a>

## Leave small images alone

**`w=800&fit=shrink`**

Makes large images smaller, and leaves small ones as they are.

**`w=800&fit=enlarge`**

Makes small images larger, and leaves large ones as they are.

<a id="use-it"></a>

## Fit every screen

Offer a few widths, and each browser downloads the one that fits its screen.

```html
<img
  src="https://upcdn.io/W142hJk/image/launch.jpg?w=800&f=webp"
  srcset="https://upcdn.io/W142hJk/image/launch.jpg?w=400&f=webp 400w,
          https://upcdn.io/W142hJk/image/launch.jpg?w=800&f=webp 800w,
          https://upcdn.io/W142hJk/image/launch.jpg?w=1600&f=webp 1600w"
  sizes="(max-width: 800px) 100vw, 800px"
  alt="A rocket"
/>
```

<a id="parameters"></a>

## Parameters

Every value and default is in the image API reference:

- [w](https://www.bytescale.com/docs/image-processing-api/reference.md#w)
- [h](https://www.bytescale.com/docs/image-processing-api/reference.md#h)
- [wp](https://www.bytescale.com/docs/image-processing-api/reference.md#wp)
- [hp](https://www.bytescale.com/docs/image-processing-api/reference.md#hp)
- [fit](https://www.bytescale.com/docs/image-processing-api/reference.md#fit)
