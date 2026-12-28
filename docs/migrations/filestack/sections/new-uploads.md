> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="new-uploads"></a>

## Step 3: Send new uploads to Bytescale

Change the code that uploads to Filestack so that it uploads to `/assets` in Bytescale, and store the file path Bytescale returns where your app stored the Filestack handle or URL. Filestack cannot list your files, so the copy in the next step works from the handles your app has saved: once new uploads go to Bytescale, that list stops growing.

- [Upload Widget](https://www.bytescale.com/docs/upload-widget.md)

  Takes the place of the Filestack File Picker, with components for React, Angular, Vue and jQuery.
- [JavaScript SDK](https://www.bytescale.com/docs/uploading-with-javascript.md)

  To upload from a web page without a UI.
- [Bytescale API](https://www.bytescale.com/docs/uploading-with-curl.md)

  For uploads from your server: see uploading with cURL.
