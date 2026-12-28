> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadManagerParams

# UploadManagerParams

Parameter object passed to the `UploadManager.upload(params)` method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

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

<a id="example"></a>

## Example

```json
{
  "cancellationToken": {
    "isCancelled": false
  },
  "data": "Hello World",
  "maxConcurrentUploadParts": 2,
  "metadata": {
    "myCustomField1": true,
    "myCustomField2": {
      "hello": "world"
    },
    "anotherCustomField": 42
  },
  "mime": "text/plain",
  "onProgress": Function,
  "originalFileName": "example.txt",
  "path": {
    "fileName": "example-{UNIQUE_DIGITS_4}{ORIGINAL_FILE_EXT}",
    "folderPath": "/uploads"
  },
  "size": 11,
  "tags": [
    "example_tag"
  ]
}
```

<a id="properties"></a>

## Properties

<a id="cancellationToken"></a>

### cancellationToken Optional

Cancellation token to allow the upload to be cancelled after it has started.

*Type:* [`CancellationToken`](https://www.bytescale.com/docs/types/CancellationToken.md)

<a id="data"></a>

### data Required

The data to upload.

The supported types for this parameter vary between the different [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

Please refer to each SDK's documentation for this field's type.

<a id="maxConcurrentUploadParts"></a>

### maxConcurrentUploadParts Optional

*Type:* Number

<a id="metadata"></a>

### metadata Optional

Arbitrary JSON to store against the file as metadata.

You can retrieve this later via a [GetFileDetails](https://www.bytescale.com/docs/file-api/GetFileDetails.md) request.

*Type:* [`FileMetadata`](https://www.bytescale.com/docs/types/FileMetadata.md)

<a id="mime"></a>

### mime Optional

The file's MIME type.

*Example:* `"text/plain"`

*Type:* String

*Min Length:* 3

*Max Length:* 255

<a id="onProgress"></a>

### onProgress Optional

Callback taking a single parameter: an object of type [`UploadManagerProgressEvent`](https://www.bytescale.com/docs/types/UploadManagerProgressEvent.md).

*Type:* Function

<a id="originalFileName"></a>

### originalFileName Optional

The file's original name on the user's device.

*Example:* `"example.txt"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="path"></a>

### path Optional

The path to upload the file to.

*Type:* [`FilePathDefinition`](https://www.bytescale.com/docs/types/FilePathDefinition.md)

<a id="size"></a>

### size Optional

Size of the file [`data`](https://www.bytescale.com/docs/types/UploadManagerParams.md#data) being uploaded, in bytes.

Conditional: only include if both [`data`](https://www.bytescale.com/docs/types/UploadManagerParams.md#data) is a stream.

*Example:* `11`

*Type:* Integer

*Minimum:* `0`

<a id="tags"></a>

### tags Optional

The file tags to store against the file.

When you associate file tags with a file, Bytescale checks which rules match the tags (if any) and applies those rules to the upload request:

Rules can include max file size checks, traffic limit checks, rate limit checks, and so forth. These are configured in the Bytescale Dashboard.

*Example:* `["example_tag"]`

*Type:* String\[\]
