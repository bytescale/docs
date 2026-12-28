> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="existing-files"></a>

## Step 2: Serve your existing files

A Bytescale URL names a file by its path, where a Filestack URL uses a handle. A Filestack folder in Bytescale gives each of your existing files a path, the folder followed by the handle, and reads the file from Filestack when it is first requested. The folder your app uses falls back to it for any file it does not have yet.

Connect Filestack on the Migrate page of the Bytescale Dashboard, with your app secret if your Filestack app has security turned on. Your files are then served from `/assets` by their handles straight away.

[Open the Migrate page](https://www.bytescale.com/get-started?returnTo=%2Fdashboard%2Fmigrate%3Fsource%3DFilestack%26goal%3Dmigrate)

If Filestack stores your files in a bucket of your own, or your URLs use a storage alias (`src://`), connect a Bytescale folder to that storage instead: Bytescale reads from Amazon S3, Google Cloud Storage and Azure, among others. See [Storage Options](https://www.bytescale.com/docs/storage/sources.md).

To set the folders up yourself, see [Filestack folders](https://www.bytescale.com/docs/storage/sources/filestack.md) and [Fallback folders](https://www.bytescale.com/docs/storage/fallback-folders.md).
