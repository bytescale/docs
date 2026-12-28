> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BeginMultipartUploadParams

# BeginMultipartUploadParams

Parameter object passed to the [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "beginMultipartUploadRequest": BeginMultipartUploadRequest
}
```

<a id="example"></a>

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "beginMultipartUploadRequest": {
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
}
```

<a id="properties"></a>

## Properties

<a id="accountId"></a>

### accountId Required

Your account ID.

This is visible on the settings page:

[Bytescale Dashboard](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

<a id="beginMultipartUploadRequest"></a>

### beginMultipartUploadRequest Required

Request body for [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md).

*Type:* [`BeginMultipartUploadRequest`](https://www.bytescale.com/docs/types/BeginMultipartUploadRequest.md)
