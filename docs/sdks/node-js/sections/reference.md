> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/sdks/node-js

Section of: [Bytescale JavaScript SDK (Node.js)](https://www.bytescale.com/docs/sdks/node-js.md)

<a id="reference"></a>

## API Reference

<a id="AuthManager"></a>

### AuthManager

Use the `AuthManager` to authenticate **browser requests** to the Bytescale API and Bytescale CDN using JWTs.

> For **server-side** requests, we recommend using secret API keys instead of JWTs. If want to use JWTs but cannot use the AuthManager, you will need to handle JWTs manually according to the [authentication docs](https://www.bytescale.com/docs/auth.md) or use [Secure URLs](https://www.bytescale.com/docs/secure-urls.md).

Instructions:

1. [Create a JWT endpoint](https://www.bytescale.com/docs/auth/generating-jwts.md).
2. Call `AuthManager.beginAuthSession` in your client-side code (see instructions below).
3. The Bytescale SDK will authenticate all subsequent requests to the Bytescale API and CDN using JWTs.

> To learn more about private files, authentication, and JWTs, please see: [Authentication »](https://www.bytescale.com/docs/auth.md)

<a id="BeginAuthSession"></a>

#### beginAuthSession

Begins a JWT auth session with the Bytescale API and Bytescale CDN.

You must first [create a JWT endpoint](https://www.bytescale.com/docs/auth/generating-jwts.md) in your backend API.

After calling this method, the Bytescale SDK will periodically acquire a JWT from your backend API, which then be used to authenticate subsequent requests to the Bytescale API and CDN from the browser.

You can only call this method if `isAuthSessionActive() === false` else an error will be returned.

You should call this method after the user has signed into your web app.

After calling this method:

1. You must `await` the returned promise before attempting to perform any downloads or API operations that require authentication.

   > `isAuthSessionActive()` will return `true` immediately after `beginAuthSession()` is called (but before the promise resolves).
   >
   > `isAuthSessionReady()` will return `true` only after the promise succeeds, so can also be used to check for auth readiness.
2. You can then use private file URLs in `src` elements in img/video/audio elements, etc.

> You can only call this method in the browser. For **server-side** requests, we recommend using secret API keys instead of JWTs. If want to use JWTs but cannot use the AuthManager, you will need to handle JWTs manually according to the [authentication docs](https://www.bytescale.com/docs/auth.md) or use [Secure URLs](https://www.bytescale.com/docs/secure-urls.md).

Signature

```typescript
function beginAuthSession(params: BeginAuthSessionParams): Promise<void>
```

Parameters

```json
{
  "accountId": String,
  "authHeaders": Function,
  "authUrl": String,
  "options": BeginAuthSessionParamsOptions,
  "serviceWorkerScript": String
}
```

See details: [`BeginAuthSessionParams`](https://www.bytescale.com/docs/types/BeginAuthSessionParams.md)

Example

```javascript
import * as Bytescale from "@bytescale/sdk";

async function onSignIn() {

  // The URL for your auth API endpoint.
  // - For help implementing your auth API endpoint, see: https://www.bytescale.com/docs/auth/generating-jwts
  // Your URL must:
  // - Return a JWT as plain text.
  // - Return a 'content-type: text/plain' response header.
  // - Return a 200 status code.
  // - Return a signed JWT (i.e. the JWT must include 2x "." characters) using RS256.
  // - The public key certificate must be added to the Bytescale Dashboard.
  // - The JWT must not be wrapped with "".
  const authUrl = "https://your-web-app/your-auth-url";

  // Headers required by your auth API endpoint (e.g. 'authorization' header).
  const authHeaders = () => Promise.resolve({
    authorization: "some auth token"
  });

  // Wait for authentication to complete:
  await Bytescale.AuthManager.beginAuthSession({
    accountId: "YOUR_ACCOUNT_ID", // e.g. "W142hJk"
    authUrl,
    authHeaders,
    // Optional:
    // - To support modern browsers that block third-party cookies (like Safari),
    //   you should consider enabling service workers by uncommenting the below.
    // - Before uncommenting, you must implement the "/bytescale-auth-sw.js" script.
    // - See: https://www.bytescale.com/docs/types/BeginAuthSessionParams#serviceWorkerScript
    // serviceWorkerScript: "/bytescale-auth-sw.js"
  });
}

// Call this after your user signs in:
await onSignIn();

// After the 'onSignIn' promise completes:
// - You can start referencing private files in <img> elements, etc.
// - You can start performing other operations permitted by the JWT in your client-side code.
//   (e.g. file deletions, file uploads to specific folders, etc.)
```

<a id="EndAuthSession"></a>

#### endAuthSession

Ends a JWT auth session with the Bytescale API and Bytescale CDN.

Signature

```typescript
function endAuthSession(): Promise<void>
```

Parameters

This method takes no parameters.

<a id="IsAuthSessionActive"></a>

#### isAuthSessionActive

Checks if an authenticated Bytescale API and Bytescale CDN session is active.

This is `true` immediately after the `beginAuthSession()` method is called.

Check this flag before attempting to call `beginAuthSession()`: `beginAuthSession()` will fail if `isAuthSessionActive() === true`.

Signature

```typescript
function isAuthSessionActive(): boolean
```

Parameters

This method takes no parameters.

Result

Returns a `boolean` value.

<a id="IsAuthSessionReady"></a>

#### isAuthSessionReady

Checks if an authenticated Bytescale API and Bytescale CDN session is active and ready to authenticate HTTP requests.

This is `true` only after the `beginAuthSession()` promise succeeds (i.e. when private files are ready to be loaded).

Check this flag before attempting to load private files (e.g. when rendering `<img>` elements that reference private files).

Signature

```typescript
function isAuthSessionReady(): boolean
```

Parameters

This method takes no parameters.

Result

Returns a `boolean` value.

<a id="UploadManager"></a>

### UploadManager

Use the `UploadManager` to upload files, strings, BLOBs, buffers, and streams to Bytescale.

<a id="Upload"></a>

#### upload

Uploads a file, string, BLOB, buffer, or stream as the `data` parameter. (`size` is only required if the data is a stream.)

Signature

```typescript
function upload(params: UploadManagerParams): Promise<FileDetails>
```

Parameters

```json
{
  "cancellationToken": CancellationToken,
  "data": Object,
  "maxConcurrentUploadParts": Number,
  "metadata": FileMetadata,
  "mime": String,
  "onProgress": Function,
  "originalFileName": String,
  "path": FilePathDefinition,
  "size": Integer,
  "tags": String[]
}
```

See details: [`UploadManagerParams`](https://www.bytescale.com/docs/types/UploadManagerParams.md)

Result

```json
{
  "accountId": String,
  "etag": String | Null,
  "filePath": String,
  "fileUrl": String,
  "lastModified": Object,
  "metadata": FileMetadata,
  "mime": String,
  "originalFileName": String | Null,
  "size": Integer,
  "tags": String[]
}
```

See details: [`FileDetails`](https://www.bytescale.com/docs/types/FileDetails.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const uploadManager = new Bytescale.UploadManager({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

uploadManager
  .upload({
    "data": "Hello World"
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="UploadApi"></a>

### UploadApi

Client methods for the [Upload API](https://www.bytescale.com/docs/upload-api.md).

> Use the [UploadManager](https://www.bytescale.com/docs/sdks/node-js/sections/reference.md#UploadManager) instead of calling these methods directly.

<a id="UploadFromUrl"></a>

#### uploadFromUrl

Upload from a URL with a single HTTP request:

Signature

```typescript
function uploadFromUrl(params: UploadFromUrlParams): Promise<BasicUploadResponse>
```

Parameters

```json
{
  "accountId": String,
  "uploadFromUrlRequest": UploadFromUrlRequest
}
```

See details: [`UploadFromUrlParams`](https://www.bytescale.com/docs/types/UploadFromUrlParams.md)

Result

```json
{
  "accountId": String,
  "etag": String,
  "filePath": String,
  "fileUrl": String
}
```

See details: [`BasicUploadResponse`](https://www.bytescale.com/docs/types/BasicUploadResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const uploadApi = new Bytescale.UploadApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

uploadApi
  .uploadFromUrl({
    "accountId": "YOUR_ACCOUNT_ID",
    "uploadFromUrlRequest": {
      "url": "https://assets.bytescale.com/example.jpg"
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="BeginMultipartUpload"></a>

#### beginMultipartUpload

Begins a new [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md) process.

Signature

```typescript
function beginMultipartUpload(params: BeginMultipartUploadParams): Promise<BeginMultipartUploadResponse>
```

Parameters

```json
{
  "accountId": String,
  "beginMultipartUploadRequest": BeginMultipartUploadRequest
}
```

See details: [`BeginMultipartUploadParams`](https://www.bytescale.com/docs/types/BeginMultipartUploadParams.md)

Result

```json
{
  "file": FileDetails,
  "uploadId": String,
  "uploadParts": {
    "count": Integer,
    "first": UploadPart
  }
}
```

See details: [`BeginMultipartUploadResponse`](https://www.bytescale.com/docs/types/BeginMultipartUploadResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const uploadApi = new Bytescale.UploadApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

uploadApi
  .beginMultipartUpload({
    "accountId": "YOUR_ACCOUNT_ID",
    "beginMultipartUploadRequest": {
      "size": 43182
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="CompleteUploadPart"></a>

#### completeUploadPart

Marks an upload part as uploaded.

You must call this endpoint after you have successfully issued a `PUT` request to the `uploadUrl` on the corresponding [`UploadPart`](https://www.bytescale.com/docs/types/UploadPart.md).

Signature

```typescript
function completeUploadPart(params: CompleteUploadPartParams): Promise<CompleteMultipartUploadResponse>
```

Parameters

```json
{
  "accountId": String,
  "completeUploadPartRequest": CompleteUploadPartRequest,
  "uploadId": String,
  "uploadPartIndex": Integer
}
```

See details: [`CompleteUploadPartParams`](https://www.bytescale.com/docs/types/CompleteUploadPartParams.md)

Result

```json
Arbitrary JSON Object
```

See details: [`CompleteMultipartUploadResponse`](https://www.bytescale.com/docs/types/CompleteMultipartUploadResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const uploadApi = new Bytescale.UploadApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

uploadApi
  .completeUploadPart({
    "accountId": "YOUR_ACCOUNT_ID",
    "completeUploadPartRequest": {
      "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4"
    },
    "uploadId": "Kd759aLFxttm69kZ",
    "uploadPartIndex": 7
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="GetUploadPart"></a>

#### getUploadPart

Gets a remaining upload part for a [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md).

Signature

```typescript
function getUploadPart(params: GetUploadPartParams): Promise<UploadPart>
```

Parameters

```json
{
  "accountId": String,
  "uploadId": String,
  "uploadPartIndex": Integer
}
```

See details: [`GetUploadPartParams`](https://www.bytescale.com/docs/types/GetUploadPartParams.md)

Result

```json
{
  "range": UploadPartRange,
  "uploadId": String,
  "uploadPartIndex": Integer,
  "uploadUrl": String
}
```

See details: [`UploadPart`](https://www.bytescale.com/docs/types/UploadPart.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const uploadApi = new Bytescale.UploadApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

uploadApi
  .getUploadPart({
    "accountId": "YOUR_ACCOUNT_ID",
    "uploadId": "Kd759aLFxttm69kZ",
    "uploadPartIndex": 7
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="ListUploadParts"></a>

#### listUploadParts

Lists the remaining upload parts for a [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md).

An empty array is returned when the upload is complete.

Signature

```typescript
function listUploadParts(params: ListUploadPartsParams): Promise<UploadPartList>
```

Parameters

```json
{
  "accountId": String,
  "uploadId": String
}
```

See details: [`ListUploadPartsParams`](https://www.bytescale.com/docs/types/ListUploadPartsParams.md)

Result

```json
{
  "remainingUploadParts": Integer[]
}
```

See details: [`UploadPartList`](https://www.bytescale.com/docs/types/UploadPartList.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const uploadApi = new Bytescale.UploadApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

uploadApi
  .listUploadParts({
    "accountId": "YOUR_ACCOUNT_ID",
    "uploadId": "Kd759aLFxttm69kZ"
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="FileApi"></a>

### FileApi

Client methods for the [File API](https://www.bytescale.com/docs/file-api.md).

<a id="DownloadFile"></a>

#### downloadFile

Downloads a file in its original/unprocessed state.

Signature

```typescript
function downloadFile(params: DownloadFileParams): Promise<BinaryResult>
```

Parameters

```json
{
  "accountId": String,
  "cache": Boolean,
  "cache-ttl": Number,
  "cache-ttl-404": Number,
  "download-name": String,
  "enc": String,
  "exp": Object,
  "filePath": String,
  "meta-*": String,
  "path": String,
  "sig": String,
  "version": String
}
```

See details: [`DownloadFileParams`](https://www.bytescale.com/docs/types/DownloadFileParams.md)

Result

```json
{
  "blob": Function,
  "json": Function,
  "stream": Function,
  "text": Function
}
```

See details: [`BinaryResult`](https://www.bytescale.com/docs/types/BinaryResult.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

fileApi
  .downloadFile({
    "accountId": "YOUR_ACCOUNT_ID",
    "filePath": "/uploads/image.jpg"
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="ProcessFile"></a>

#### processFile

Processes a file and returns the result.

Signature

```typescript
function processFile(params: ProcessFileParams): Promise<BinaryResult>
```

Parameters

```json
{
  "<transformation-params>": TransformationParams,
  "accountId": String,
  "artifact": String,
  "cache": Boolean,
  "cache-only": Boolean,
  "cache-perm": String,
  "cache-ttl": Number,
  "cache-ttl-404": Number,
  "download-name": String,
  "enc": String,
  "exp": Object,
  "filePath": String,
  "meta-*": String,
  "path": String,
  "sig": String,
  "transformation": String,
  "version": String
}
```

See details: [`ProcessFileParams`](https://www.bytescale.com/docs/types/ProcessFileParams.md)

Result

```json
{
  "blob": Function,
  "json": Function,
  "stream": Function,
  "text": Function
}
```

See details: [`BinaryResult`](https://www.bytescale.com/docs/types/BinaryResult.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

fileApi
  .processFile({
    "accountId": "YOUR_ACCOUNT_ID",
    "filePath": "/uploads/image.jpg",
    "transformation": "image"
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="ProcessFileAndSave"></a>

#### processFileAndSave

Processes a file and saves the result.

Signature

```typescript
function processFileAndSave(params: ProcessFileAndSaveParams): Promise<ProcessFileAndSaveResponse>
```

Parameters

```json
{
  "<transformation-params>": TransformationParams,
  "accountId": String,
  "filePath": String,
  "processFileAndSaveRequest": ProcessFileAndSaveRequest,
  "transformation": String
}
```

See details: [`ProcessFileAndSaveParams`](https://www.bytescale.com/docs/types/ProcessFileAndSaveParams.md)

Result

```json
Arbitrary JSON Object
```

See details: [`ProcessFileAndSaveResponse`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

fileApi
  .processFileAndSave({
    "accountId": "YOUR_ACCOUNT_ID",
    "filePath": "/source/image.jpg",
    "processFileAndSaveRequest": {
      "destination": "/destination/image.jpg"
    },
    "transformation": "image"
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="GetFileDetails"></a>

#### getFileDetails

Gets the full details (e.g. metadata, tags, etc.) for a file.

Signature

```typescript
function getFileDetails(params: GetFileDetailsParams): Promise<FileDetails>
```

Parameters

```json
{
  "accountId": String,
  "filePath": String
}
```

See details: [`GetFileDetailsParams`](https://www.bytescale.com/docs/types/GetFileDetailsParams.md)

Result

```json
{
  "accountId": String,
  "etag": String | Null,
  "filePath": String,
  "fileUrl": String,
  "lastModified": Object,
  "metadata": FileMetadata,
  "mime": String,
  "originalFileName": String | Null,
  "size": Integer,
  "tags": String[]
}
```

See details: [`FileDetails`](https://www.bytescale.com/docs/types/FileDetails.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

fileApi
  .getFileDetails({
    "accountId": "YOUR_ACCOUNT_ID",
    "filePath": "/uploads/image.jpg"
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="CopyFile"></a>

#### copyFile

Copies a file synchronously.

Signature

```typescript
function copyFile(params: CopyFileParams): Promise<CopyFileResponse>
```

Parameters

```json
{
  "accountId": String,
  "copyFileRequest": CopyFileRequest
}
```

See details: [`CopyFileParams`](https://www.bytescale.com/docs/types/CopyFileParams.md)

Result

```json
{
  "status": Object
}
```

See details: [`CopyFileResponse`](https://www.bytescale.com/docs/types/CopyFileResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

fileApi
  .copyFile({
    "accountId": "YOUR_ACCOUNT_ID",
    "copyFileRequest": {
      "destination": "/destination/file.txt",
      "source": "/source/file.txt"
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="CopyFileBatch"></a>

#### copyFileBatch

Copies multiple files asynchronously.

Signature

```typescript
function copyFileBatch(params: CopyFileBatchParams): Promise<AsyncResponse>
```

Parameters

```json
{
  "accountId": String,
  "copyFileBatchRequest": CopyFileBatchRequest
}
```

See details: [`CopyFileBatchParams`](https://www.bytescale.com/docs/types/CopyFileBatchParams.md)

Result

```json
{
  "jobDocs": String,
  "jobId": String,
  "jobType": String,
  "jobUrl": String
}
```

See details: [`AsyncResponse`](https://www.bytescale.com/docs/types/AsyncResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

fileApi
  .copyFileBatch({
    "accountId": "YOUR_ACCOUNT_ID",
    "copyFileBatchRequest": {
      "files": [
        {
          "destination": "/destination/file.txt",
          "source": "/source/file.txt"
        }
      ]
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="DeleteFile"></a>

#### deleteFile

Deletes a file synchronously.

Requires a `secret_*` API key. Alternatively, you can use a `public_*` API key and [JWT-based auth](https://www.bytescale.com/docs/auth.md).

Signature

```typescript
function deleteFile(params: DeleteFileParams): Promise<void>
```

Parameters

```json
{
  "accountId": String,
  "filePath": String
}
```

See details: [`DeleteFileParams`](https://www.bytescale.com/docs/types/DeleteFileParams.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

fileApi
  .deleteFile({
    "accountId": "YOUR_ACCOUNT_ID",
    "filePath": "/uploads/image.jpg"
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="DeleteFileBatch"></a>

#### deleteFileBatch

Deletes multiple files asynchronously.

Requires a `secret_*` API key. Alternatively, you can use a `public_*` API key and [JWT-based auth](https://www.bytescale.com/docs/auth.md).

Signature

```typescript
function deleteFileBatch(params: DeleteFileBatchParams): Promise<AsyncResponse>
```

Parameters

```json
{
  "accountId": String,
  "deleteFileBatchRequest": DeleteFileBatchRequest
}
```

See details: [`DeleteFileBatchParams`](https://www.bytescale.com/docs/types/DeleteFileBatchParams.md)

Result

```json
{
  "jobDocs": String,
  "jobId": String,
  "jobType": String,
  "jobUrl": String
}
```

See details: [`AsyncResponse`](https://www.bytescale.com/docs/types/AsyncResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const fileApi = new Bytescale.FileApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

fileApi
  .deleteFileBatch({
    "accountId": "YOUR_ACCOUNT_ID",
    "deleteFileBatchRequest": {
      "files": [
        "/uploads/image.jpg"
      ]
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="FolderApi"></a>

### FolderApi

Client methods for the [Folder API](https://www.bytescale.com/docs/folder-api.md).

<a id="PutFolder"></a>

#### putFolder

Creates or updates the folder specified by the `folderPath`.

If the folder's ancestors do not exist, they will be created automatically (with empty [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md)).

Note: you don't need to create folders before uploading files to them.

Requires a `secret_*` API key. Alternatively, you can use a `public_*` API key and [JWT-based auth](https://www.bytescale.com/docs/auth.md).

Signature

```typescript
function putFolder(params: PutFolderParams): Promise<FolderDetails>
```

Parameters

```json
{
  "accountId": String,
  "putFolderRequest": PutFolderRequest
}
```

See details: [`PutFolderParams`](https://www.bytescale.com/docs/types/PutFolderParams.md)

Result

```json
{
  "folderPath": String,
  "settings": FolderSettings,
  "settingsInherited": FolderSettingsInherited,
  "type": String,
  "virtual": Boolean
}
```

See details: [`FolderDetails`](https://www.bytescale.com/docs/types/FolderDetails.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const folderApi = new Bytescale.FolderApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

folderApi
  .putFolder({
    "accountId": "YOUR_ACCOUNT_ID",
    "putFolderRequest": {
      "folderPath": "/uploads"
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="GetFolderDetails"></a>

#### getFolderDetails

Gets the full details (e.g. permission, storage layer, etc.) for a folder.

Returns an empty object if no settings have been configured for this folder.

Requires a `secret_*` API key. Alternatively, you can use a `public_*` API key and [JWT-based auth](https://www.bytescale.com/docs/auth.md).

Signature

```typescript
function getFolderDetails(params: GetFolderDetailsParams): Promise<FolderDetails>
```

Parameters

```json
{
  "accountId": String,
  "folderPath": String
}
```

See details: [`GetFolderDetailsParams`](https://www.bytescale.com/docs/types/GetFolderDetailsParams.md)

Result

```json
{
  "folderPath": String,
  "settings": FolderSettings,
  "settingsInherited": FolderSettingsInherited,
  "type": String,
  "virtual": Boolean
}
```

See details: [`FolderDetails`](https://www.bytescale.com/docs/types/FolderDetails.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const folderApi = new Bytescale.FolderApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

folderApi
  .getFolderDetails({
    "accountId": "YOUR_ACCOUNT_ID",
    "folderPath": "/uploads"
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="ListFolder"></a>

#### listFolder

Lists the folder's contents.

The result may be paginated: subsequent pages can be requested by passing the `cursor` from the response into the next request.

Pagination is complete when the response includes `isPaginationComplete=true`.

Signature

```typescript
function listFolder(params: ListFolderParams): Promise<ListFolderResponse>
```

Parameters

```json
{
  "accountId": String,
  "cursor": String,
  "dryRun": Boolean,
  "folderPath": String,
  "includeFiles": Boolean,
  "includeOverriddenStorage": Boolean,
  "includePhysicalFolders": Boolean,
  "includeVirtualFolders": Boolean,
  "limit": Integer,
  "recursive": Boolean
}
```

See details: [`ListFolderParams`](https://www.bytescale.com/docs/types/ListFolderParams.md)

Result

```json
{
  "cursor": String,
  "folder": FolderSummary,
  "isPaginationComplete": Boolean,
  "items": ObjectSummary[]
}
```

See details: [`ListFolderResponse`](https://www.bytescale.com/docs/types/ListFolderResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const folderApi = new Bytescale.FolderApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

folderApi
  .listFolder({
    "accountId": "YOUR_ACCOUNT_ID",
    "folderPath": "/uploads"
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="CopyFolder"></a>

#### copyFolder

Copies a folder asynchronously.

You can use [ListFolder](https://www.bytescale.com/docs/sdks/node-js/sections/reference.md#ListFolder) to preview the operation using the `dryRun` parameter.

Signature

```typescript
function copyFolder(params: CopyFolderParams): Promise<AsyncResponse>
```

Parameters

```json
{
  "accountId": String,
  "copyFolderRequest": CopyFolderRequest
}
```

See details: [`CopyFolderParams`](https://www.bytescale.com/docs/types/CopyFolderParams.md)

Result

```json
{
  "jobDocs": String,
  "jobId": String,
  "jobType": String,
  "jobUrl": String
}
```

See details: [`AsyncResponse`](https://www.bytescale.com/docs/types/AsyncResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const folderApi = new Bytescale.FolderApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

folderApi
  .copyFolder({
    "accountId": "YOUR_ACCOUNT_ID",
    "copyFolderRequest": {
      "destination": "/destination/folder",
      "source": "/source/folder",
      "recursive": true
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="CopyFolderBatch"></a>

#### copyFolderBatch

Copies multiple folders asynchronously.

You can use [ListFolder](https://www.bytescale.com/docs/sdks/node-js/sections/reference.md#ListFolder) to preview the operation using the `dryRun` parameter.

Signature

```typescript
function copyFolderBatch(params: CopyFolderBatchParams): Promise<AsyncResponse>
```

Parameters

```json
{
  "accountId": String,
  "copyFolderBatchRequest": CopyFolderBatchRequest
}
```

See details: [`CopyFolderBatchParams`](https://www.bytescale.com/docs/types/CopyFolderBatchParams.md)

Result

```json
{
  "jobDocs": String,
  "jobId": String,
  "jobType": String,
  "jobUrl": String
}
```

See details: [`AsyncResponse`](https://www.bytescale.com/docs/types/AsyncResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const folderApi = new Bytescale.FolderApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

folderApi
  .copyFolderBatch({
    "accountId": "YOUR_ACCOUNT_ID",
    "copyFolderBatchRequest": {
      "folders": [
        {
          "destination": "/destination/folder",
          "source": "/source/folder",
          "recursive": true
        }
      ]
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="DeleteFolder"></a>

#### deleteFolder

Deletes a folder asynchronously.

You can use [ListFolder](https://www.bytescale.com/docs/sdks/node-js/sections/reference.md#ListFolder) to preview the operation using the `dryRun` parameter.

**External storage:** external files are only deleted when you directly delete a file or subfolder of a folder that has external storage configured. If you delete the folder itself, only the mapping is removed.

**Fallbacks and mounts:** deleting a folder also removes its `fallback` or `mount`, if it has one. The files in the other folder are not deleted, but this folder no longer serves them. Only account admins can set these fields, but anyone with permission to delete the folder can remove them this way.

Requires a `secret_*` API key. Alternatively, you can use a `public_*` API key and [JWT-based auth](https://www.bytescale.com/docs/auth.md).

Signature

```typescript
function deleteFolder(params: DeleteFolderParams): Promise<AsyncResponse>
```

Parameters

```json
{
  "accountId": String,
  "deleteFolderRequest": DeleteFolderRequest
}
```

See details: [`DeleteFolderParams`](https://www.bytescale.com/docs/types/DeleteFolderParams.md)

Result

```json
{
  "jobDocs": String,
  "jobId": String,
  "jobType": String,
  "jobUrl": String
}
```

See details: [`AsyncResponse`](https://www.bytescale.com/docs/types/AsyncResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const folderApi = new Bytescale.FolderApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

folderApi
  .deleteFolder({
    "accountId": "YOUR_ACCOUNT_ID",
    "deleteFolderRequest": {
      "folderPath": "/uploads"
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="DeleteFolderBatch"></a>

#### deleteFolderBatch

Deletes multiple folders asynchronously.

You can use [ListFolder](https://www.bytescale.com/docs/sdks/node-js/sections/reference.md#ListFolder) to preview the operation using the `dryRun` parameter.

**External storage:** external files are only deleted when you directly delete a file or subfolder of a folder that has external storage configured. If you delete the folder itself, only the mapping is removed.

**Fallbacks and mounts:** deleting a folder also removes its `fallback` or `mount`, if it has one. The files in the other folder are not deleted, but this folder no longer serves them. Only account admins can set these fields, but anyone with permission to delete the folder can remove them this way.

Requires a `secret_*` API key. Alternatively, you can use a `public_*` API key and [JWT-based auth](https://www.bytescale.com/docs/auth.md).

Signature

```typescript
function deleteFolderBatch(params: DeleteFolderBatchParams): Promise<AsyncResponse>
```

Parameters

```json
{
  "accountId": String,
  "deleteFolderBatchRequest": DeleteFolderBatchRequest
}
```

See details: [`DeleteFolderBatchParams`](https://www.bytescale.com/docs/types/DeleteFolderBatchParams.md)

Result

```json
{
  "jobDocs": String,
  "jobId": String,
  "jobType": String,
  "jobUrl": String
}
```

See details: [`AsyncResponse`](https://www.bytescale.com/docs/types/AsyncResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const folderApi = new Bytescale.FolderApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

folderApi
  .deleteFolderBatch({
    "accountId": "YOUR_ACCOUNT_ID",
    "deleteFolderBatchRequest": {
      "folders": [
        {
          "folderPath": "/uploads"
        }
      ]
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="JobApi"></a>

### JobApi

Client methods for the [Job API](https://www.bytescale.com/docs/job-api.md).

<a id="GetJob"></a>

#### getJob

Gets information on a background job.

Requires a `secret_*` API key.

Signature

```typescript
function getJob(params: GetJobParams): Promise<JobSummary>
```

Parameters

```json
{
  "accountId": String,
  "jobId": String,
  "jobType": String
}
```

See details: [`GetJobParams`](https://www.bytescale.com/docs/types/GetJobParams.md)

Result

```json
{
  "accountId": String,
  "created": Object,
  "error": {
    "code": String,
    "details": Object,
    "message": String,
    "timestamp": String
  },
  "jobDocs": String,
  "jobId": String,
  "jobType": String,
  "jobUrl": String,
  "lastUpdated": Object,
  "status": String,
  "summary": JsonObject
}
```

See details: [`JobSummary`](https://www.bytescale.com/docs/types/JobSummary.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const jobApi = new Bytescale.JobApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

jobApi
  .getJob({
    "accountId": "YOUR_ACCOUNT_ID",
    "jobId": "01ARZ3NDEKTSV4RRFFQ69G5FAV",
    "jobType": "AntivirusJob"
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="ListRecentJobs"></a>

#### listRecentJobs

Lists the most recently created jobs for each specified job type. Returns up to 100 cache reset jobs and up to 10 jobs of each other type.

Requires a `secret_*` API key.

Signature

```typescript
function listRecentJobs(params: ListRecentJobsParams): Promise<ListRecentJobsResponse>
```

Parameters

```json
{
  "accountId": String,
  "jobType": String[]
}
```

See details: [`ListRecentJobsParams`](https://www.bytescale.com/docs/types/ListRecentJobsParams.md)

Result

```json
{
  "items": JobSummary[]
}
```

See details: [`ListRecentJobsResponse`](https://www.bytescale.com/docs/types/ListRecentJobsResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const jobApi = new Bytescale.JobApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

jobApi
  .listRecentJobs({
    "accountId": "YOUR_ACCOUNT_ID",
    "jobType": [
      "AntivirusJob"
    ]
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="CancelJob"></a>

#### cancelJob

Cancels an in-progress background job.

Requires a `secret_*` API key.

Signature

```typescript
function cancelJob(params: CancelJobParams): Promise<void>
```

Parameters

```json
{
  "accountId": String,
  "jobId": String,
  "jobType": String
}
```

See details: [`CancelJobParams`](https://www.bytescale.com/docs/types/CancelJobParams.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const jobApi = new Bytescale.JobApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

jobApi
  .cancelJob({
    "accountId": "YOUR_ACCOUNT_ID",
    "jobId": "01ARZ3NDEKTSV4RRFFQ69G5FAV",
    "jobType": "AntivirusJob"
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="CacheApi"></a>

### CacheApi

Client methods for the [Cache API](https://www.bytescale.com/docs/cache-api.md).

<a id="ListPermanentCache"></a>

#### listPermanentCache

Lists files stored in the [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md).

The `pattern` matches the same files as a [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) reset with [ResetCache](https://www.bytescale.com/docs/sdks/node-js/sections/reference.md#ResetCache).

Use an encoded CDN path like `/image/My%20Photos/photo.jpg?w=800`. Append `*` to `/image/My%20Photos/` for that folder or to `/` for the entire account.

Only a final asterisk acts as a wildcard. Use `%20` for a space and `%2520` for the literal text `%20`.

Each item includes its account-relative cache path, last modified time, and size in bytes. Query values

are hidden in displayed paths. The original pattern still matches the exact cache entries.

Requires a `secret_*` API key with permission to list the account root and all descendant folders.

Signature

```typescript
function listPermanentCache(params: ListPermanentCacheParams): Promise<ListPermanentCacheResponse>
```

Parameters

```json
{
  "accountId": String,
  "listPermanentCacheRequest": ListPermanentCacheRequest
}
```

See details: [`ListPermanentCacheParams`](https://www.bytescale.com/docs/types/ListPermanentCacheParams.md)

Result

```json
{
  "items": PermanentCacheFile[],
  "nextPageToken": String
}
```

See details: [`ListPermanentCacheResponse`](https://www.bytescale.com/docs/types/ListPermanentCacheResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const cacheApi = new Bytescale.CacheApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

cacheApi
  .listPermanentCache({
    "accountId": "YOUR_ACCOUNT_ID",
    "listPermanentCacheRequest": {
      "pattern": "/raw/example.jpg"
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```

<a id="ResetCache"></a>

#### resetCache

Resets the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md) cache for a specific path, path prefix, or for your entire account.

You can choose to reset the [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md), or [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md), or both caches.

**Warning:** Resetting the [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) (by setting `resetPermanentCache: true`) may lead to a significant increase in processing time if numerous file transformations need to be re-performed upon their next request.

**Recommended:** Prevent cache resets by adding a `?v=<etag>` querystring parameter to your URLs. This ensures your URLs change when your files change, eliminating the need for cache resets. The `etag` field is returned by [GetFileDetails](https://www.bytescale.com/docs/sdks/node-js/sections/reference.md#GetFileDetails) and all upload operations, and can be saved to your database.

**Example patterns:**

- `"/raw/example.jpg"`

- `"/image/example.jpg?w=800"`

- `"/image/customers/abc*"` (all paths starting with `/image/customers/abc`)

To restrict a prefix to a folder, append `*` after the final slash of the folder path (e.g. `/image/customers/abc/`).

To reset the entire account, append `*` to `/`.

Use the URL-encoded path without the account ID, for example `/image/My%20Photos/photo.jpg?w=800`.

Keep the query string intact. Encode a literal question mark in a filename as `%3F`, a percent sign as `%25`, and an asterisk as `%2A`.

Only a final asterisk acts as a wildcard. Use `/image/My%20Photos/photo.jpg*` to include query variants and other paths starting with this name.

Edge resets do not support paths containing `~`.

Signature

```typescript
function resetCache(params: ResetCacheParams): Promise<AsyncResponse>
```

Parameters

```json
{
  "accountId": String,
  "resetCacheRequest": ResetCacheRequest
}
```

See details: [`ResetCacheParams`](https://www.bytescale.com/docs/types/ResetCacheParams.md)

Result

```json
{
  "jobDocs": String,
  "jobId": String,
  "jobType": String,
  "jobUrl": String
}
```

See details: [`AsyncResponse`](https://www.bytescale.com/docs/types/AsyncResponse.md)

Example

```typescript
import * as Bytescale from "@bytescale/sdk";
import nodeFetch from "node-fetch";

const cacheApi = new Bytescale.CacheApi({
  fetchApi: nodeFetch, // import nodeFetch from "node-fetch"; // Only required for Node.js. TypeScript: 'nodeFetch as any' may be necessary.
  apiKey: "YOUR_API_KEY" // e.g. "secret_xxxxx"
});

cacheApi
  .resetCache({
    "accountId": "YOUR_ACCOUNT_ID",
    "resetCacheRequest": {
      "pattern": "/raw/example.jpg",
      "resetEdgeCache": true,
      "resetPermanentCache": true
    }
  })
  .then(
    result => console.log(result),
    error => console.error(error)
  );
```
