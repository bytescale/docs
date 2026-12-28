> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="order-of-transformations"></a>

## Order of transformations

Cloudinary runs its components strictly in the order they appear in the URL. Bytescale groups consecutive image parameters by step type and runs each step in order. For example, text overlay parameters (such as color and rotation) form a single step when placed together. Inserting a whole-image blur between them splits the text overlay into two steps: text overlay → blur → text overlay. The second text overlay does not inherit settings from the first and uses default values for any omitted parameters.

To keep Cloudinary's order, write the Bytescale parameters in the same order as the Cloudinary components.

Crop, then resize

Cloudinary `https://res.cloudinary.com/demo/image/upload/c_crop,h_300,w_300,x_100,y_100/c_scale,w_150/sample.jpg`

Bytescale `https://upcdn.io/W142hJk/image/example.jpg?crop-x=100&crop-y=100&crop-w=300&crop-h=300&w=150`

Resize, then crop

Cloudinary `https://res.cloudinary.com/demo/image/upload/c_scale,w_400/c_crop,h_100,w_200,x_10,y_20/sample.jpg`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?w=400&crop-x=10&crop-y=20&crop-w=200&crop-h=100`

Resize, rotate, then blur

Cloudinary `https://res.cloudinary.com/demo/image/upload/c_scale,w_400/a_90/e_blur:500/sample.jpg`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?w=400&rotate=90&blur=5`

The exception is when Bytescale applies neighboring steps together, which it does where it can to speed up transformations. It then uses a fixed order for some of them: it resizes and rotates before it blurs, sharpens or extends the canvas, and it mirrors before it rotates. If your Cloudinary URL applies two of these the other way round, such as a blur that must be finished before a rotation, or a border that must be resized along with the image, put `flush=true` between them. It finishes the parameters before it, so the parameters after it work on that result. The image takes longer to process with `flush=true`, so only use it for this.

Blur, then rotate

Cloudinary `https://res.cloudinary.com/demo/image/upload/e_blur:1000/a_45/sample.jpg`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?blur=10&flush=true&rotate=45`

> Without `flush=true`, Bytescale rotates the image before it blurs it, so the corners added by the rotation are blurred too. With it, the blur is finished first and those corners stay sharp, as they do on Cloudinary.

Resize twice

Cloudinary `https://res.cloudinary.com/demo/image/upload/c_scale,w_300/c_scale,h_0.5/sample.jpg`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?w=300&flush=true&h=50pc`

> The second resize halves the height of the result of the first resize.

In image URLs, the output parameters (`f`, `q` and the color settings) describe the final image, so they can go anywhere.

In archive URLs, keep each file followed by its associated file options in the documented order.
