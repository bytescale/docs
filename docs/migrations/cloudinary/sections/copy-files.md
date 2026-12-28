> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="copy-files"></a>

## Step 4: Copy your files to Bytescale

Copy your files into Bytescale before you switch your app over, so that each page loads from Bytescale's storage as soon as you switch it. The copy only reads from Cloudinary: nothing in your Cloudinary account is moved, changed or deleted, and every Cloudinary URL keeps working.

Start it from the Migrate page once new uploads go to Bytescale. Bytescale checks every Cloudinary path, copies your files in the background and verifies each one. You can switch your app over while it runs.
