> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/optimize

# Make images smaller

Send far fewer bytes for the same picture, by changing its size, its format and its quality.

…/image/launch.jpg?w=1080&f=webp

Original

Result

<a id="savings"></a>

## What each setting saves

Start with the width, since that often saves the most. Then pick a format, and a quality.

- Original  
  2.8 MB
- w=1080  
  25 KB
- w=1080&f=webp  
  12 KB
- w=1080&f=webp&q=70  
  9 KB

We measured these with a 3500 × 2310 JPEG. Your own images will differ.

<a id="format"></a>

## Pick a format

**`f=webp`**

Small, quick to make, and works in every current browser. A good first choice.

**`f=avif&q=50`**

Can be smaller still. Lower the quality too, because AVIF files are large at the default.

**`f=jpg`**

For emails, and for software that can’t open the newer formats.

**`f=png`**

For screenshots and drawings that need every pixel to stay the same.

<a id="quality"></a>

## Pick a quality

`q` goes from 1, the smallest file, to 100, the best picture. Try 70 first, and go lower until you can see the difference.

The same number doesn’t look the same in every format, so choose the format first and the quality after it.

<a id="small-originals"></a>

## Leave small images alone

Making an image larger adds bytes and no detail. With `fit=shrink`, an image that’s already smaller keeps its own size:

**`w=1080&fit=shrink&f=webp`**

At most 1080 pixels wide.

<a id="use-it"></a>

## Use it on your page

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
- [f](https://www.bytescale.com/docs/image-processing-api/reference.md#f)
- [f2](https://www.bytescale.com/docs/image-processing-api/reference.md#f2)
- [q](https://www.bytescale.com/docs/image-processing-api/reference.md#q)
- [c](https://www.bytescale.com/docs/image-processing-api/reference.md#c)
- [fit](https://www.bytescale.com/docs/image-processing-api/reference.md#fit)
