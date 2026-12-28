> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/sdks/node-js

Section of: [Bytescale JavaScript SDK (Node.js)](https://www.bytescale.com/docs/sdks/node-js.md)

<a id="processing"></a>

## Transforming Files

You can transform uploaded files using Bytescale's File Processing APIs:

[Image API Read the docs](https://www.bytescale.com/docs/image-processing-api.md)

[Video API Read the docs](https://www.bytescale.com/docs/video-processing-api.md)

[Audio API Read the docs](https://www.bytescale.com/docs/audio-processing-api.md)

[Antivirus API Read the docs](https://www.bytescale.com/docs/antivirus-api.md)

[Archive API Read the docs](https://www.bytescale.com/docs/archive-processing-api.md)

<a id="process-file-example-code"></a>

### Transforming files with code

To transform files with code and receive the result as a binary stream in JavaScript, use the `processFile` method:

```javascript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";
import fs from "fs";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "public_xxxxx"
});

fileApi
  .processFile({
    accountId: "YOUR_ACCOUNT_ID", // e.g. "W142hJk"
    filePath: "/uploads/2022/12/25/launch.jpg",

    // Transformation Presets vs File Processing APIs:
    // - To use a preset:
    //   - Specify the preset name below (e.g. "thumbnail").
    //   - Exclude the "transformationParams" field.
    //   - Presets are created in the Bytescale Dashboard.
    // - To use a File Processing API:
    //   - Specify the File Processing API below (e.g. "image", "video", "audio", etc).
    //   - Include the "transformationParams" field.
    //   - Parameters are documented here: https://www.bytescale.com/docs/file-processing-apis
    transformation: "image",

    // Array Support:
    // - Certain File Processing APIs, such as the Archive Processing API, have transformation
    //   parameters that can be specified multiple times (e.g. the "file" parameter).
    // - To do this, use multiple objects to specify the same parameter name multiple times.
    transformationParams: [
      {
        w: 800,
        h: 600,
        fit: "crop"
      }
    ]
  })
  .then(response => response.stream()) // .text() | .json() | .blob() | .stream()
  .then(
    imageByteStream =>
      new Promise((resolve, reject) => {
        const writer = fs.createWriteStream("launch-thumbnail.jpg");
        writer.on("close", resolve);
        writer.on("error", reject);
        imageByteStream.pipe(writer);
      })
  )
  .then(
    () => console.log("Thumbnail saved to 'launch-thumbnail.jpg'"),
    error => console.error(error)
  );
```

> Alternatively: [build a URL to your transformed file »](https://www.bytescale.com/docs/sdks/node-js/sections/building-urls.md)

<a id="process-file-example-url"></a>

### Transforming files via the URL

To transform files via the URL, [use the `UrlBuilder`](https://www.bytescale.com/docs/sdks/node-js/sections/building-urls.md) to construct file transformation URLs (see below).

File transformation URLs can be used in your webpages, e.g. in the `src` attribute of `<img>` and `<video>` elements.
