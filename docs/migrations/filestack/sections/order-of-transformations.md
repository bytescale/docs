> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="order-of-transformations"></a>

## Order of transformations

Filestack runs its tasks strictly in the order they appear in the URL. Bytescale groups consecutive image parameters by step type and runs each step in order. For example, text overlay parameters (such as color and rotation) form a single step when placed together. Inserting a whole-image blur between them splits the text overlay into two steps: text overlay → blur → text overlay. The second text overlay does not inherit settings from the first and uses default values for any omitted parameters.

To keep Filestack's order, write the Bytescale parameters in the same order as the Filestack tasks.

Crop, then resize

Filestack `https://cdn.filestackcontent.com/crop=dim:[1300,450,900,900]/resize=width:300/pdn7PhZdT02GoYZCVYeF`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?crop-x=1300&crop-y=450&crop-w=900&crop-h=900&w=300`

Resize, then crop

Filestack `https://cdn.filestackcontent.com/resize=width:750/crop=dim:[10,20,100,50]/pdn7PhZdT02GoYZCVYeF`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?w=750&crop-x=10&crop-y=20&crop-w=100&crop-h=50`

Resize, rotate, then blur

Filestack `https://cdn.filestackcontent.com/resize=width:400/rotate=deg:90/blur=amount:5/pdn7PhZdT02GoYZCVYeF`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?w=400&rotate=90&blur=5`

The exception is when Bytescale applies neighboring steps together, which it does where it can to speed up transformations. It then uses a fixed order for some of them: it resizes and rotates before it blurs, sharpens or extends the canvas, and it mirrors before it rotates. If your Filestack URL applies two of these the other way round, such as a blur that must be finished before a rotation, or a border that must be resized along with the image, put `flush=true` between them. It finishes the parameters before it, so the parameters after it work on that result. The image takes longer to process with `flush=true`, so only use it for this.

Blur, then rotate

Filestack `https://cdn.filestackcontent.com/blur=amount:10/rotate=deg:45/pdn7PhZdT02GoYZCVYeF`

Bytescale `https://upcdn.io/W142hJk/image/launch.jpg?blur=10&flush=true&rotate=45`

> Without `flush=true`, Bytescale rotates the image before it blurs it, so the corners added by the rotation are blurred too. With it, the blur is finished first and those corners stay sharp, as they do on Filestack.

In image URLs, the output parameters (`f`, `q` and the color settings) describe the final image, so they can go anywhere.

In archive URLs, keep each file followed by its associated file options in the documented order.
