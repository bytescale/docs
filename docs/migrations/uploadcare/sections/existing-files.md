> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="existing-files"></a>

## Step 2: Serve your existing files

You do not have to copy your files to start. An Uploadcare folder in Bytescale reads each file straight from your Uploadcare project. The folder falls back to Uploadcare for any file Bytescale does not have yet, and new files get uploaded to your Bytescale account, so your URLs keep working while your files are copied.

Connect Uploadcare on the Migrate page of the Bytescale Dashboard, with your project's CDN domain, such as `https://<subdomain>.ucarecd.net/`, and its API keys. Your images, video, audio and other files are then served from `/assets` by their UUIDs straight away.

[Open the Migrate page](https://www.bytescale.com/get-started?returnTo=%2Fdashboard%2Fmigrate%3Fsource%3DUploadcare%26goal%3Dmigrate)

Bytescale reads the files your project delivers without a signature, so it does not work for a project that requires signed URLs.

To set the folders up yourself, see [Uploadcare folders](https://www.bytescale.com/docs/storage/sources/uploadcare.md) and [Fallback folders](https://www.bytescale.com/docs/storage/fallback-folders.md).
