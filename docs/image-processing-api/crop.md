> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/crop

# Crop images to what matters

Get the exact shape you need, and keep the most interesting part of the picture in it.

…/image/launch.jpg?w=400&h=400&crop=smart

Original

Result

<a id="what-to-keep"></a>

## Choose what to keep

Set a width and a height, then say which part to keep. `smart` looks for detail, strong colors and skin tones.

- `crop=smart`  
  The most interesting part
- `crop=left`  
  Always the left side

`right`, `center`, `top`, `bottom` and the corners, such as `top-left`, work too.

<a id="shape"></a>

## Choose a shape

- `w=400&h=400&crop=smart`  
  A square, for profile photos
- `w=400&h=500&crop=smart`  
  Tall, for product cards
- `w=1200&h=600&crop=top`  
  Wide, for banners and link previews

<a id="exact-area"></a>

## Crop an exact area

If you know which part you want, for example because someone dragged a box around it, give its position and size in pixels:

- `crop-x=1050&crop-y=350&crop-w=1400&crop-h=1400`  
  1050 pixels from the left and 350 from the top, 1400 wide and 1400 high
- `crop-x=1050&crop-y=350&crop-w=1400&crop-h=1400&w=400`  
  Add a width, and that part is resized as well

<a id="good-to-know"></a>

## If nothing is cropped

`crop` needs both `w` and `h`. With only those two and no `crop`, you get the whole image, made small enough to fit inside them.

<a id="use-it"></a>

## Use it on your page

```html
<img
  src="https://upcdn.io/W142hJk/image/launch.jpg?w=400&h=400&crop=smart&f=webp"
  width="400"
  height="400"
  alt="A rocket"
/>
```

<a id="parameters"></a>

## Parameters

Every value and default is in the image API reference:

- [w](https://www.bytescale.com/docs/image-processing-api/reference.md#w)
- [h](https://www.bytescale.com/docs/image-processing-api/reference.md#h)
- [crop](https://www.bytescale.com/docs/image-processing-api/reference.md#crop)
- [fit](https://www.bytescale.com/docs/image-processing-api/reference.md#fit)
- [crop-x](https://www.bytescale.com/docs/image-processing-api/reference.md#crop-x)
- [crop-y](https://www.bytescale.com/docs/image-processing-api/reference.md#crop-y)
- [crop-w](https://www.bytescale.com/docs/image-processing-api/reference.md#crop-w)
- [crop-h](https://www.bytescale.com/docs/image-processing-api/reference.md#crop-h)
