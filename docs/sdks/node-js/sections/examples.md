> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/sdks/node-js

Section of: [Bytescale JavaScript SDK (Node.js)](https://www.bytescale.com/docs/sdks/node-js.md)

<a id="examples"></a>

## Examples

<a id="upload-file-example"></a>

### Upload a File Basic Example

To upload a file with the Bytescale JavaScript SDK for Node.js (basic example):

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const uploadManager = new Bytescale.UploadManager({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "free" // Get API key: https://www.bytescale.com/get-started
});

uploadManager
  .upload({
    // Supported types:
    // - String
    // - Blob
    // - ArrayBuffer
    // - Buffer
    // - ReadableStream (Node.js), e.g. fs.createReadStream("file.txt")
    data: "Hello World",

    // Required if 'data' is a stream, buffer, or string.
    mime: "text/plain",

    // Required if 'data' is a stream, buffer, or string.
    originalFileName: "my_file.txt",

    // Required if 'data' is a stream.
    // size: 5098, // e.g. fs.statSync("file.txt").size
  })
  .then(
    ({ fileUrl, filePath }) => {

      // --------------------------------------------
      // File successfully uploaded!
      // --------------------------------------------
      // The 'filePath' uniquely identifies the file,
      // and is what you should save to your DB.
      // --------------------------------------------
      console.log(`File uploaded to: ${fileUrl}`);

    },
    error => console.error(`Error: ${error.message}`, error)
  );
```

**See also:** [`UploadManagerParams`](https://www.bytescale.com/docs/types/UploadManagerParams.md)

<a id="upload-file-advanced-example"></a>

### Upload a File Advanced Example

To upload a file with the Bytescale JavaScript SDK for Node.js (advanced example):

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const uploadManager = new Bytescale.UploadManager({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "free" // Get API key: https://www.bytescale.com/get-started
});

uploadManager
  .upload({

    // Supported types:
    // - String
    // - Blob
    // - ArrayBuffer
    // - Buffer
    // - ReadableStream (Node.js), e.g. fs.createReadStream("file.txt")
    data: "Hello World",

    // ---------
    // Optional:
    // ---------

    // Required if 'data' is a stream.
    // size: 5098, // e.g. fs.statSync("file.txt").size

    // Required if 'data' is a stream, buffer, or string.
    mime: "text/plain",

    // Required if 'data' is a stream, buffer, or string.
    originalFileName: "my_file.txt",

    // Reports progress: bytesTotal, bytesSent, progress.
    // onProgress: ({ progress }) => console.log(progress),

    // Controls multipart upload concurrency. Ignored if 'data' is a stream.
    // maxConcurrentUploadParts: 4,

    // Up to 2KB of arbitrary JSON.
    // metadata: {
    //   productId: 60891
    // },

    // Up to 25 tags per file.
    // tags: [
    //   "example_tag"
    // ],

    // About file paths:
    // - Your API key's "file upload path" is used by default, and can be changed by editing the API key's settings.
    // - You can override the API key's file upload path by specifying a path below.
    // - You may use path variables (e.g. "{UTC_DAY}"): https://www.bytescale.com/docs/path-variables
    // path: {
    //   folderPath: "/uploads/{UTC_YEAR}/{UTC_MONTH}/{UTC_DAY}",
    //   fileName: "{UTC_TIME_TOKEN_INVERSE}{UNIQUE_DIGITS_2}{ORIGINAL_FILE_EXT}"
    // },

    // Set to 'isCancelled = true' after invoking 'upload' to cancel the upload.
    // cancellationToken: {
    //   isCancelled: false
    // }
  })
  .then(
    ({ fileUrl, filePath }) => {

      // --------------------------------------------
      // File successfully uploaded!
      // --------------------------------------------
      // The 'filePath' uniquely identifies the file,
      // and is what you should save to your DB.
      // --------------------------------------------
      console.log(`File uploaded to: ${fileUrl}`);

    },
    error => console.error(`Error: ${error.message}`, error)
  );
```

**See also:** [`UploadManagerParams`](https://www.bytescale.com/docs/types/UploadManagerParams.md) and [Path Variables](https://www.bytescale.com/docs/path-variables.md)

<a id="download-file-example"></a>

### Download a File

To download a file from your Bytescale account:

```javascript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "public_xxxxx"
});

fileApi
  .downloadFile({
    accountId: "YOUR_ACCOUNT_ID", // e.g. "W142hJk"
    filePath: "/uploads/2022/12/25/hello_world.txt"
  })
  .then(response => response.text()) // .text() | .json() | .blob() | .stream()
  .then(
    fileContents => console.log(fileContents),
    error => console.error(error)
  );
```

> To learn more about these parameters, see the [DownloadFile](https://www.bytescale.com/docs/file-api/DownloadFile.md) operation »
>
> To get a file's URL (instead of downloading the file as a binary stream) use the [UrlBuilder](https://www.bytescale.com/docs/sdks/node-js/sections/building-urls.md) »

<a id="delete-file-example"></a>

### Delete a File

To delete an uploaded file:

```javascript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

fileApi
  .deleteFile({
    accountId: "YOUR_ACCOUNT_ID", // e.g. "W142hJk"
    filePath: "/uploads/2022/12/25/launch.jpg"
  })
  .then(
    () => console.log("File deleted."),
    error => console.error(error)
  );
```

> There are no additional parameters to pass to the [DeleteFile](https://www.bytescale.com/docs/file-api/DeleteFile.md) operation.

<a id="list-files-example"></a>

### List Files

To list the children of a folder:

```javascript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const folderApi = new Bytescale.FolderApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

folderApi
  .listFolder({
    accountId: "YOUR_ACCOUNT_ID", // e.g. "W142hJk"
    folderPath: "/",
    recursive: false
  })
  .then(
    // Note: operation is paginated, see 'result.cursor' and 'params.cursor'.
    result => console.log(`Items in folder: ${result.items.length}`),
    error => console.error(error)
  );
```

> To learn more about these parameters, see the [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) operation »

<a id="get-file-metadata-example"></a>

### Get File Metadata

To get the full details of a file (including any custom metadata):

```javascript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

fileApi
  .getFileDetails({
    accountId: "YOUR_ACCOUNT_ID", // e.g. "W142hJk"
    filePath: "/uploads/2022/12/25/launch.jpg"
  })
  .then(
    fileDetails => console.log(fileDetails), // includes: size, mime, metadata, etc.
    error => console.error(error)
  );
```

> There are no additional parameters to pass to the [GetFileDetails](https://www.bytescale.com/docs/file-api/GetFileDetails.md) operation.
