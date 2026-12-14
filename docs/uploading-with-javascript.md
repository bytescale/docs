> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/uploading-with-javascript

# Get Started

Bytescale simplifies file uploading, file processing, content optimization, and content delivery.

- [Upload Widget](https://www.bytescale.com/docs.md)
- [Upload with JS SDK](https://www.bytescale.com/docs/uploading-with-javascript.md)
- [Upload with cURL](https://www.bytescale.com/docs/uploading-with-curl.md)
- [Transform Uploaded Files](https://www.bytescale.com/docs/processing-files.md)
- [Transform External Files](https://www.bytescale.com/docs/processing-external-files.md)

Install the [JavaScript SDK](https://www.bytescale.com/docs/sdks/javascript.md) to upload files without a UI:

```html
<html>
  <head>
    <script src="https://js.bytescale.com/sdk/v3"></script>
    <script>
      // import * as Bytescale from "@bytescale/sdk";
      const uploadManager = new Bytescale.UploadManager({
        apiKey: "free" // Get API key: https://www.bytescale.com/get-started
      });


      const onFileSelected = async event => {
        const file = event.target.files[0];
        try {
          const { fileUrl, filePath } = await uploadManager.upload({ data: file });
          alert(`File uploaded:\n${fileUrl}`);
        } catch (e: any) {
          alert(`Error:\n${e.message}`);
        }
      }
    </script>
  </head>
  <body>
    <input type="file" onchange="onFileSelected(event)" />
  </body>
</html>
```

Or with NPM:

```
npm install @bytescale/sdk
```

```javascript
import * as Bytescale from "@bytescale/sdk";


const uploadManager = new Bytescale.UploadManager({
  apiKey: "free" // Get API key: https://www.bytescale.com/get-started
});


const onFileSelected = async event => {
  const file = event.target.files[0];
  try {
    const { fileUrl, filePath } = await uploadManager.upload({ data: file });
    alert(`File uploaded:\n${fileUrl}`);
  } catch (e: any) {
    alert(`Error:\n${e.message}`);
  }
}


//
// <input type="file" onchange="onFileSelected(event)" />
//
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
