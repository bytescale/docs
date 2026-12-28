> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/upload-widget

# Upload Widget

Beautiful upload widget with support for: image previews, cropping, dragging, and more.

<a id="install"></a>

## Installation

To install the Upload Widget, use this script tag:

```html
<script src="https://js.bytescale.com/upload-widget/v4"></script>
```

Or install via NPM:

```bash
npm install @bytescale/upload-widget
```

<a id="usage"></a>

## Usage

To add file uploads to your web app, use these code snippets:

<a id="modal-example"></a>

### Option 1: Create an Upload Button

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

<a id="dropzone-example"></a>

### Option 2: Create a Dropzone Area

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

        maxFileCount: 10,

        // Dropzone configuration:
        layout: "inline",
        container: "#my-container",

        showFinishButton: true,

        // To remove the 'finish' button:
        // showFinishButton: false,
        // onUpdate: ({ uploadedFiles, pendingFiles, failedFiles }) => {
        //   const fileUrls = uploadedFiles.map(x => x.fileUrl).join("\n");
        //   if (fileUrls.length > 0) {
        //     alert(`File(s) uploaded:\n\n${fileUrls}`);
        //   }
        // }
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
  <body>
    <div id="my-container"
         style="position: relative; margin: 0 auto; width: 80%; height: 350px;">
    </div>
  </body>
</html>
```

> Special behavior for dropzones:
>
> The parent `<div>` must use `position: relative` and have both `width` and `height` set.
>
> `.open()` only returns when `showFinishButton = true` (i.e. when the user clicks "Finish").
>
> `onUpdate` must be used when `showFinishButton = false`.
>
> Default value: `showFinishButton = false`

<a id="result"></a>

## Result

The result of the `open` method is a `Promise` of:

```javascript
[
  {
    "accountId": "YOUR_ACCOUNT_ID",
    "filePath": "/uploads/image.jpg",
    "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/image.jpg",
    "originalFile": {
      "accountId": "YOUR_ACCOUNT_ID",
      "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4",
      "filePath": "/uploads/image.jpg",
      "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/image.jpg",
      "metadata": {
        "myCustomField1": true,
        "myCustomField2": {
          "hello": "world"
        },
        "anotherCustomField": 42
      },
      "mime": "image/jpeg",
      "originalFileName": "example.jpg",
      "size": 43182,
      "tags": [
        "example_tag"
      ]
    }
  }
]
```

> See: [`UploadWidgetResult`](https://www.bytescale.com/docs/types/UploadWidgetResult.md)

<a id="configuration"></a>

## Configuration

Configuration is provided like so:

```typescript
const options = {
  apiKey: "free", // Get API key: https://www.bytescale.com/get-started
  maxFileCount: 1
};

// Example 1: without a framework
UploadWidget.open(options);

// Example 2: with a framework wrapper like '@bytescale/upload-widget-react'
<UploadDropzone options={options} />
```

All fields are optional (except for `apiKey`):

```javascript
{
  "apiKey": "public_A623uY2RvnNq1vZ80fYgGyhKN0U7",
  "editor": {
    "images": {
      "allowResizeOnMove": true,
      "crop": true,
      "cropFilePath": Function,
      "cropRatio": 1,
      "cropShape": "circ",
      "preview": true
    }
  },
  "layout": "modal",
  "locale": {
    "addAnotherFileBtn": "Add another file...",
    "addAnotherImageBtn": "Add another image...",
    "cancelBtn": "cancel",
    "cancelBtnClicked": "cancelled",
    "cancelPreviewBtn": "Cancel",
    "continueBtn": "Continue",
    "cropBtn": "Crop",
    "customValidationFailed": "Failed to validate file.",
    "doneBtn": "Done",
    "fileSizeLimitPrefix": "File size limit:",
    "finishBtn": "Finished",
    "finishBtnIcon": true,
    "imageCropNumberPrefix": "Image",
    "maxFilesReachedPrefix": "Maximum number of files:",
    "maxImagesReachedPrefix": "Maximum number of images:",
    "orDragDropFile": "...or drag and drop a file.",
    "orDragDropFileMulti": "...or drag and drop files.",
    "orDragDropImage": "...or drag and drop an image.",
    "orDragDropImageMulti": "...or drag and drop images.",
    "processingFile": "Processing file...",
    "removeBtn": "remove",
    "removeBtnClicked": "removed",
    "retryBtn": "retry",
    "retryBtnClicked": "retried",
    "submitBtnError": "Error!",
    "submitBtnLoading": "Please wait...",
    "unsupportedFileType": "File type not supported.",
    "uploadFileBtn": "Upload a File",
    "uploadFileMultiBtn": "Upload Files",
    "uploadImageBtn": "Upload an Image",
    "uploadImageMultiBtn": "Upload Images",
    "xOfY": "of"
  },
  "maxFileCount": 1,
  "maxFileSizeBytes": 10485760,
  "metadata": {
    "myCustomField1": true,
    "myCustomField2": {
      "hello": "world"
    },
    "anotherCustomField": 42
  },
  "mimeTypes": [
    "image/jpeg"
  ],
  "multi": false,
  "onInit": Function,
  "onPreUpload": Function,
  "onUpdate": Function,
  "path": {
    "fileName": "image.jpg",
    "fileNameFallback": "image.jpg",
    "fileNameVariablesEnabled": true,
    "folderPath": "/uploads",
    "folderPathVariablesEnabled": true
  },
  "showFinishButton": true,
  "showRemoveButton": true,
  "styles": {
    "breakpoints": {
      "fullScreenHeight": 420,
      "fullScreenWidth": 750
    },
    "colors": {
      "active": "#528fff",
      "error": "#d23f4d",
      "primary": "#377dff",
      "shade100": "#333",
      "shade200": "#7a7a7a",
      "shade300": "#999",
      "shade400": "#a5a6a8",
      "shade500": "#d3d3d3",
      "shade600": "#dddddd",
      "shade700": "#f0f0f0",
      "shade800": "#f8f8f8",
      "shade900": "#fff"
    },
    "fontFamilies": {
      "base": "-apple-system, blinkmacsystemfont, Segoe UI, helvetica, arial, sans-serif"
    },
    "fontSizes": {
      "base": 16
    }
  },
  "tags": [
    "example_tag"
  ]
}
```

> See: [`UploadWidgetConfig`](https://www.bytescale.com/docs/types/UploadWidgetConfig.md)

You can disable image, video, and PDF previews by setting `preview: false`

You can disable the image cropper by setting `crop: false`

<a id="processing"></a>

## Transforming Files

You can transform uploaded files using Bytescale's File Processing APIs:

[Image API Read the docs](https://www.bytescale.com/docs/image-processing-api.md)

[Video API Read the docs](https://www.bytescale.com/docs/video-processing-api.md)

[Audio API Read the docs](https://www.bytescale.com/docs/audio-processing-api.md)

[Antivirus API Read the docs](https://www.bytescale.com/docs/antivirus-api.md)

[Archive API Read the docs](https://www.bytescale.com/docs/archive-processing-api.md)

<a id="building-urls"></a>

## Building URLs

After uploading a file, you should save its `filePath` to your DB instead of its `fileUrl`, and use the `UrlBuilder` to lazily create URLs:

- `filePath` values are shorter.
- `filePath` values allow you to change the domain in the future (e.g. if you move to a custom CNAME).
- `filePath` values allow you to select different file transformations at runtime (e.g. `/raw/`, `/image/`, etc.).

Install the [Bytescale JavaScript SDK](https://www.bytescale.com/docs/sdks/javascript.md) to use the `UrlBuilder`:

```bash
npm install @bytescale/sdk
```

<a id="building-urls-for-raw-files"></a>

### Raw Files

Using the `UrlBuilder` to get raw file URLs (i.e. URLs to original files):

```javascript
// import * as Bytescale from "@bytescale/sdk";

// Returns: "https://upcdn.io/abc1234/raw/launch.jpg"
Bytescale.UrlBuilder.url({
  accountId: "abc1234",
  filePath: "/launch.jpg"
});
```

> You can upload any file type to Bytescale. Use `/raw/` when downloading files that don't need to be transformed.

<a id="building-urls-for-transformation-presets"></a>

### Transformation Presets

Using the `UrlBuilder` to transform files using transformation presets:

```javascript
// import * as Bytescale from "@bytescale/sdk";

// Returns: "https://upcdn.io/abc1234/thumbnail/launch.jpg"
Bytescale.UrlBuilder.url({
  accountId: "abc1234",
  filePath: "/launch.jpg",
  options: {
    transformation: "preset",
    transformationPreset: "thumbnail"
  }
});
```

> Transformation presets are created in the [Bytescale Dashboard](https://www.bytescale.com/dashboard/transformations).

<a id="building-urls-for-images"></a>

### Images

Using the `UrlBuilder` to transform images using the [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md):

```javascript
// import * as Bytescale from "@bytescale/sdk";

// Process images with:
// ↪ https://upcdn.io/abc1234/image/example.jpg?w=800&h=600
Bytescale.UrlBuilder.url({
  accountId: "abc1234",
  filePath: "/example.jpg",
  options: {
    transformation: "image",
    transformationParams: {
      "w": 800,
      "h": 600
    }
  }
});
```

> See the [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md) for the full list of `transformationParams` when `transformation: "image"`.

<a id="building-urls-for-videos"></a>

### Videos

Using the `UrlBuilder` to transform videos using the [Video Processing API](https://www.bytescale.com/docs/video-processing-api.md):

```javascript
// import * as Bytescale from "@bytescale/sdk";

// Process videos with:
// ↪ https://upcdn.io/abc1234/video/example.mov?f=mp4-h264&h=1080
Bytescale.UrlBuilder.url({
  accountId: "abc1234",
  filePath: "/example.mov",
  options: {
    transformation: "video",
    transformationParams: {
      "f": "mp4-h264",
      "h": 1080
    }
  }
});
```

> See the [Video Processing API](https://www.bytescale.com/docs/video-processing-api.md) for the full list of `transformationParams` when `transformation: "video"`.

<a id="building-urls-for-audio"></a>

### Audio

Using the `UrlBuilder` to transform audio using the [Audio Processing API](https://www.bytescale.com/docs/audio-processing-api.md):

```javascript
// import * as Bytescale from "@bytescale/sdk";

// Process audio with:
// ↪ https://upcdn.io/abc1234/audio/example.wav?f=aac&br=192
Bytescale.UrlBuilder.url({
  accountId: "abc1234",
  filePath: "/example.wav",
  options: {
    transformation: "audio",
    transformationParams: {
      "f": "aac",
      "br": 192
    }
  }
});
```

> See the [Audio Processing API](https://www.bytescale.com/docs/audio-processing-api.md) for the full list of `transformationParams` when `transformation: "audio"`.

<a id="building-urls-for-archives"></a>

### Archives

Using the `UrlBuilder` to extract the file `document.docx` from the uploaded ZIP file `launch.zip`:

```javascript
// import * as Bytescale from "@bytescale/sdk";

// Returns: "https://upcdn.io/abc1234/archive/launch.zip?m=extract&artifact=/document.docx"
Bytescale.UrlBuilder.url({
  accountId: "abc1234",
  filePath: "/launch.zip",
  options: {
    transformation: "archive",
    transformationParams: {
      m: "extract"
    },
    artifact: "/document.docx"
  }
});
```

> See the [Archive Processing API](https://www.bytescale.com/docs/archive-processing-api.md) for the full list of `transformationParams` when `transformation: "archive"`.

<a id="building-urls-for-antivirus"></a>

### Antivirus

Using the `UrlBuilder` to scan files for viruses, trojans, and other malware:

```javascript
// import * as Bytescale from "@bytescale/sdk";

// Returns: "https://upcdn.io/abc1234/antivirus/launch.zip"
Bytescale.UrlBuilder.url({
  accountId: "abc1234",
  filePath: "/launch.zip",
  options: {
    transformation: "antivirus"
  }
});
```

> See the [Antivirus API](https://www.bytescale.com/docs/antivirus-api.md) for full details about the JSON response structure.

<a id="auth"></a>

## Authentication

The Bytescale Upload Widget requires a Bytescale API key, and optionally a JWT:

<a id="api-keys"></a>

### API keys

You must always pass an `apiKey` to the Upload Widget [configuration object](https://www.bytescale.com/docs/upload-widget.md#configuration).

With API key auth, the requester has access to the resources [configured in the API key's permissions](https://www.bytescale.com/docs/auth/api-keys.md).

- **Secret API keys:** can perform all API operations (see the [Bytescale JavaScript SDK](https://www.bytescale.com/docs/sdks/javascript.md)).
- **Public API keys:** allow uploads by default. You can configure download access in the API key's permissions. File overwrites, file deletes, and other destructive operations require a JWT that grants those permissions.

You must always use **public API keys** (e.g. `public_***`) in your client-side code.

<a id="jwts"></a>

### JWTs (Optional)

When using **public API keys** you can optionally pass a **JWT** to extend the requester's permissions beyond that of the API key. In addition, you can configure your API key to make it reject requests that aren't accompanied by a valid JWT. This prevents users from taking your API key and using it outside of your application.

JWTs are [issued by your application](https://www.bytescale.com/docs/auth/generating-jwts.md) and are verified by Bytescale using a public key certificate.

> To use JWTs, please use the [Bytescale JavaScript SDK `AuthManager` »](https://www.bytescale.com/docs/sdks/javascript.md#AuthManager)

<a id="frameworks"></a>

## Frameworks

The Upload Widget provides NPM packages for several popular frameworks:

[React Read the docs](https://www.bytescale.com/docs/upload-widget/react.md)

[Angular Read the docs](https://www.bytescale.com/docs/upload-widget/angular.md)

[Vue Read the docs](https://www.bytescale.com/docs/upload-widget/vue.md)

[jQuery Read the docs](https://www.bytescale.com/docs/upload-widget/jquery.md)
