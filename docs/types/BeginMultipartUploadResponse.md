> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BeginMultipartUploadResponse

# BeginMultipartUploadResponse

Response body for [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md).

<a id="syntax"></a>

## Structure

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

<a id="example"></a>

## Example

```json
{
  "file": {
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
  },
  "uploadId": "Kd759aLFxttm69kZ",
  "uploadParts": {
    "count": 12,
    "first": {
      "range": {
        "inclusiveEnd": 5242879,
        "inclusiveStart": 0
      },
      "uploadId": "Kd759aLFxttm69kZ",
      "uploadPartIndex": 7,
      "uploadUrl": "https://...long-url...x-id=PutObject"
    }
  }
}
```

<a id="properties"></a>

## Properties

<a id="file"></a>

### file Required

Details of the file being uploaded, including its file metadata, file tags, original file name, and MIME type.

*Type:* [`FileDetails`](https://www.bytescale.com/docs/types/FileDetails.md)

<a id="uploadId"></a>

### uploadId Required

A unique ID for the [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md) session created as a result of this request.

*Example:* `"Kd759aLFxttm69kZ"`

*Type:* String

*Length:* 16

<a id="uploadParts-count"></a>

### uploadParts.count Required

The number of parts the file will be uploaded with.

*Example:* `12`

*Type:* Integer

*Minimum:* `1`

<a id="uploadParts-first"></a>

### uploadParts.first Required

Represents the first part of a file to be uploaded as part of the [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md).

*Type:* [`UploadPart`](https://www.bytescale.com/docs/types/UploadPart.md)

<a id="usages"></a>

## Used by

- [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md)
