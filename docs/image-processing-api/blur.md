> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/blur

# Blur images

Soften a background, hide a photo until it’s unlocked, or show something while the real image loads.

…/image/launch.jpg?w=800&blur=20

Original

Result

<a id="amount"></a>

## Choose how much

Set the width too. The same number looks stronger on a small image than on a large one.

- `w=800&blur=5`  
  A little soft
- `w=800&blur=20`  
  Shapes, but no detail
- `w=800&blur=60`  
  Only the colors

For a light blur that takes the least time to make, use `blur=fast`.

<a id="placeholder"></a>

## Show it while the image loads

A tiny, blurred copy is only a few hundred bytes. Put it behind the real image:

```html
<img
  src="https://upcdn.io/W142hJk/image/launch.jpg?w=800&f=webp"
  style="background: url('https://upcdn.io/W142hJk/image/launch.jpg?w=40&blur=2&f=webp') center / cover"
  width="800"
  height="528"
  alt="A rocket"
/>
```

<a id="blurhash"></a>

## Or get it as text

`f=blurhash` returns a short text instead of an image, which you can store with your data. The [BlurHash](https://blurha.sh) libraries turn it back into a picture.

```
M94Ci1kCDNWB.AQ*fPp1fQVrNhayxtofM{
```

<a id="protect"></a>

## Keep the original private

Anyone can take the blur off by editing the URL, unless you stop them. [Secure URLs](https://www.bytescale.com/docs/secure-urls.md) show how.

<a id="parameters"></a>

## Parameters

Every value and default is in the image API reference:

- [blur](https://www.bytescale.com/docs/image-processing-api/reference.md#blur)
- [f](https://www.bytescale.com/docs/image-processing-api/reference.md#f)
- [w](https://www.bytescale.com/docs/image-processing-api/reference.md#w)
