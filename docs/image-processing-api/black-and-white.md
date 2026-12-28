> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/black-and-white

# Make images black and white

Take the color out, turn it down, or replace it with one of your own.

…/image/launch.jpg?grayscale=true

Original

Result

<a id="colors"></a>

## Choose how much color

- `grayscale=true`  
  No color at all
- `saturation=-50`  
  Half the color
- `tint=377dff`  
  One color, such as your brand’s

<a id="use-it"></a>

## Show the color on hover

Put both versions in the same place, and hide the black and white one when someone points at it.

```html
<div class="photo">
  <img src="https://upcdn.io/W142hJk/image/launch.jpg?w=800&f=webp" alt="A rocket" />
  <img src="https://upcdn.io/W142hJk/image/launch.jpg?w=800&f=webp&grayscale=true" alt="" />
</div>
```

```
.photo { position: relative; }
.photo img { display: block; width: 100%; }
.photo img + img { position: absolute; top: 0; transition: opacity 0.3s; }
.photo:hover img + img { opacity: 0; }
```

<a id="parameters"></a>

## Parameters

Every value and default is in the image API reference:

- [grayscale](https://www.bytescale.com/docs/image-processing-api/reference.md#grayscale)
- [saturation](https://www.bytescale.com/docs/image-processing-api/reference.md#saturation)
- [tint](https://www.bytescale.com/docs/image-processing-api/reference.md#tint)
- [brightness](https://www.bytescale.com/docs/image-processing-api/reference.md#brightness)
- [lightness](https://www.bytescale.com/docs/image-processing-api/reference.md#lightness)
- [hue](https://www.bytescale.com/docs/image-processing-api/reference.md#hue)
