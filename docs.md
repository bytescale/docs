> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs

# Get Started

Bytescale simplifies file uploading, file processing, content optimization, and content delivery.

- [Upload Widget](https://www.bytescale.com/docs.md)
- [Upload with JS SDK](https://www.bytescale.com/docs/uploading-with-javascript.md)
- [Upload with cURL](https://www.bytescale.com/docs/uploading-with-curl.md)
- [Transform Uploaded Files](https://www.bytescale.com/docs/processing-files.md)
- [Transform External Files](https://www.bytescale.com/docs/processing-external-files.md)

To upload files with Bytescale's [Upload Widget](https://www.bytescale.com/docs/upload-widget.md):

```html
<html>
  <head>
    <script src="https://js.bytescale.com/upload-widget/v4"></script>
    <script>
      // -----
      // Configuration:
      // https://www.bytescale.com/docs/upload-widget#configuration
      // -----
      const options = {
        apiKey: "free", // Get API key: https://www.bytescale.com/get-started
        maxFileCount: 1
      };


      // import * as Bytescale from "@bytescale/upload-widget";
      Bytescale.UploadWidget.open(options).then(
        files => {
          const fileUrls = files.map(x => x.fileUrl).join("\n");
          const success = fileUrls.length === 0
            ? "No file selected."
            : `File uploaded:\n\n${fileUrls}`;
          alert(success);
        },
        error => {
          alert(error);
        }
      );
    </script>
  </head>
  <body></body>
</html>
```

Or with NPM:

```
npm install @bytescale/upload-widget
```

```javascript
import * as Bytescale from "@bytescale/upload-widget";


// -----
// Configuration:
// https://www.bytescale.com/docs/upload-widget#configuration
// -----
const options = {
  apiKey: "free", // Get API key: https://www.bytescale.com/get-started
  maxFileCount: 1
};


Bytescale.UploadWidget.open(options).then(
  files => {
    const fileUrls = files.map(x => x.fileUrl).join("\n");
    const success = fileUrls.length === 0
      ? "No file selected."
      : `File uploaded:\n\n${fileUrls}`;


    alert(success);
  },
  error => {
    alert(error);
  }
);
```

The [Upload Widget](https://www.bytescale.com/docs/upload-widget.md) (our ready-made UI component) supports these web frameworks:

[React Read the docs](https://www.bytescale.com/docs/upload-widget/react.md)

[Angular Read the docs](https://www.bytescale.com/docs/upload-widget/angular.md)

[Vue Read the docs](https://www.bytescale.com/docs/upload-widget/vue.md)

[jQuery Read the docs](https://www.bytescale.com/docs/upload-widget/jquery.md)

The [JavaScript SDK](https://www.bytescale.com/docs/sdks/javascript.md) (our headless library) supports browsers & Node.js:

[JavaScript Read the docs](https://www.bytescale.com/docs/sdks/javascript.md)

[Node.js Read the docs](https://www.bytescale.com/docs/sdks/node-js.md)

Learn more about downloading and processing files:

[Downloading Files Read the docs](https://www.bytescale.com/docs/file-api/DownloadFile.md)

[Image Processing API Read the docs](https://www.bytescale.com/docs/image-processing-api.md)

[Video Processing API Read the docs](https://www.bytescale.com/docs/video-processing-api.md)

[Audio Processing API Read the docs](https://www.bytescale.com/docs/audio-processing-api.md)
