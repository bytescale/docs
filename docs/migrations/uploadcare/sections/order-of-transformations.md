> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="order-of-transformations"></a>

## Order of transformations

Uploadcare runs its operations in the order they appear in the URL, with exceptions such as blur, which it applies after resizing wherever it is written. Bytescale groups consecutive image parameters by step type and runs each step in order. For example, text overlay parameters (such as color and rotation) form a single step when placed together. Inserting a whole-image blur between them splits the text overlay into two steps: text overlay → blur → text overlay. The second text overlay does not inherit settings from the first and uses default values for any omitted parameters.

To keep Uploadcare's order, write the Bytescale parameters in the same order as the Uploadcare operations.

Crop, then resize

Uploadcare `https://examples.ucarecd.net/22240276-2f06-41f8-9411-755c8ce926ed/-/crop/900x900/1300,450/-/resize/300x/`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?crop-x=1300&crop-y=450&crop-w=900&crop-h=900&w=300`

Resize, then crop

Uploadcare `https://examples.ucarecd.net/22240276-2f06-41f8-9411-755c8ce926ed/-/resize/750x/-/crop/100x50/10,20/`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?w=750&crop-x=10&crop-y=20&crop-w=100&crop-h=50`

Blur and resize

Uploadcare `https://examples.ucarecd.net/22240276-2f06-41f8-9411-755c8ce926ed/-/blur/100/-/resize/300x/`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?blur=10&w=300`

> Uploadcare blurs the image after resizing it, even though the blur comes first in the URL, and Bytescale does the same.

The exception is when Bytescale applies neighboring steps together, which it does where it can to speed up transformations. It then uses a fixed order for some of them: it resizes and rotates before it blurs, sharpens or extends the canvas, and it mirrors before it rotates. If your Uploadcare URL applies two of these the other way round, such as a rotation that must be finished before the image is mirrored, put `flush=true` between them. It finishes the parameters before it, so the parameters after it work on that result. The image takes longer to process with `flush=true`, so only use it for this. To apply the EXIF orientation before an explicit rotation, put `rotate=auto&flush=true` before the angle.

Rotate, then mirror

Uploadcare `https://examples.ucarecd.net/22240276-2f06-41f8-9411-755c8ce926ed/-/rotate/90/-/mirror/`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?rotate=270&flush=true&flip=x`

> Without `flush=true`, Bytescale mirrors the image before it rotates it, which leaves the image upside down compared with Uploadcare's result. You can also mirror on the other axis before rotating instead: `flip=y&rotate=270` returns the same image.

In image URLs, the output parameters (`f`, `q` and the color settings) describe the final image, so they can go anywhere.

In archive URLs, keep each file followed by its associated file options in the documented order.
