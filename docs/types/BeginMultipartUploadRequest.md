> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BeginMultipartUploadRequest

# BeginMultipartUploadRequest

Request body for [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md).

<a id="syntax"></a>

## Structure

```json
{
  "metadata": FileMetadata,
  "mime": String,
  "originalFileName": String,
  "path": FilePathDefinition,
  "protocol": String,
  "size": Integer,
  "tags": String[]
}
```

<a id="example"></a>

## Example

```json
{
  "metadata": {
    "myCustomField1": true,
    "myCustomField2": {
      "hello": "world"
    },
    "anotherCustomField": 42
  },
  "mime": "text/plain",
  "originalFileName": "example.txt",
  "path": {
    "fileName": "example-{UNIQUE_DIGITS_4}{ORIGINAL_FILE_EXT}",
    "folderPath": "/uploads"
  },
  "protocol": "1.1",
  "size": 43182,
  "tags": [
    "example_tag"
  ]
}
```

<a id="properties"></a>

## Properties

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

<a id="protocol"></a>

### protocol Optional

Multipart upload protocol version to use.

The latest [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md) use the latest supported version.

*Recommended:* `"1.1"`

*Default:* `"1.0"`

*Type:* String

*Allowed Values:* `"1.0"`, `"1.1"`

<a id="size"></a>

### size Required

The size of the file in bytes.

*Example:* `43182`

*Type:* Integer

*Minimum:* `0`

<a id="tags"></a>

### tags Optional

The file tags to store against the file.

When you associate file tags with a file, Bytescale checks which rules match the tags (if any) and applies those rules to the upload request:

Rules can include max file size checks, traffic limit checks, rate limit checks, and so forth. These are configured in the Bytescale Dashboard.

*Example:* `["example_tag"]`

*Type:* String\[\]

<a id="usages"></a>

## Used by

- [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md)
- [BeginMultipartUploadParams](https://www.bytescale.com/docs/types/BeginMultipartUploadParams.md)
