> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="new-uploads"></a>

## Step 3: Send new uploads to Bytescale

Change the code that uploads to Uploadcare so that it uploads to `/assets` in Bytescale, and store the file path Bytescale returns where your app stored the Uploadcare UUID or URL. From then on your Uploadcare project stops growing.

- [Upload Widget](https://www.bytescale.com/docs/upload-widget.md)

  Takes the place of Uploadcare's File Uploader, with components for React, Angular, Vue and jQuery.
- [JavaScript SDK](https://www.bytescale.com/docs/uploading-with-javascript.md)

  To upload from a web page without a UI.
- [Bytescale API](https://www.bytescale.com/docs/uploading-with-curl.md)

  For uploads from your server: see uploading with cURL.
