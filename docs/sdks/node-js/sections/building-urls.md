> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/sdks/node-js

Section of: [Bytescale JavaScript SDK (Node.js)](https://www.bytescale.com/docs/sdks/node-js.md)

<a id="building-urls"></a>

## Building URLs

After uploading a file, you should save its `filePath` to your DB instead of its `fileUrl`, and use the `UrlBuilder` to lazily create URLs:

- `filePath` values are shorter.
- `filePath` values allow you to change the domain in the future (e.g. if you move to a custom CNAME).
- `filePath` values allow you to select different file transformations at runtime (e.g. `/raw/`, `/image/`, etc.).

You can use the `UrlBuilder` to create URLs from `filePath` values:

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
