> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="new-uploads"></a>

## Step 3: Send new uploads to Bytescale

Change the code that uploads to Cloudinary so that it uploads to `/assets` in Bytescale, and store the file path Bytescale returns where your app stored the Cloudinary public ID. From then on your Cloudinary account stops growing.

- [Upload Widget](https://www.bytescale.com/docs/upload-widget.md)

  For uploads from a web page, with components for React, Angular, Vue and jQuery.
- [JavaScript SDK](https://www.bytescale.com/docs/uploading-with-javascript.md)

  To upload from a web page without a UI.
- [Bytescale API](https://www.bytescale.com/docs/uploading-with-curl.md)

  For uploads from your server: see uploading with cURL.
