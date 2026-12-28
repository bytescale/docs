> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="switching-over"></a>

## Step 5: Switch your app over

Find where your app builds its Cloudinary URLs: in most apps that is one helper function or one image component. Translate them with the [translator or the API from step 1](https://www.bytescale.com/docs/migrations/cloudinary.md#translate-a-url), and put the folder in front of each file path: `/sample.jpg` becomes `/assets/sample.jpg`. Do the same for any Cloudinary URLs stored in your database or your content.

Switch one page at a time, release it and check it. Cloudinary keeps serving every URL you have not switched, so if something looks wrong, put the Cloudinary URL back.
