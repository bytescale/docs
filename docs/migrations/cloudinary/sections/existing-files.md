> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="existing-files"></a>

## Step 2: Serve your existing files

You do not have to copy your files to start. A Cloudinary folder in Bytescale reads each file straight from your Cloudinary account. The folder falls back to Cloudinary for any file Bytescale does not have yet, and new files get uploaded to your Bytescale account, so your URLs keep working while your files are copied.

Connect Cloudinary on the Migrate page of the Bytescale Dashboard, with an API key that Bytescale only uses to read. Your images, video, audio and other files are then served from `/assets` straight away.

[Open the Migrate page](https://www.bytescale.com/get-started?returnTo=%2Fdashboard%2Fmigrate%3Fsource%3DCloudinary%26goal%3Dmigrate)

Bytescale reads the files Cloudinary delivers publicly. Files with the `private` or `authenticated` delivery type are not read.

To set the folders up yourself, see [Cloudinary folders](https://www.bytescale.com/docs/storage/sources/cloudinary.md) and [Fallback folders](https://www.bytescale.com/docs/storage/fallback-folders.md).
