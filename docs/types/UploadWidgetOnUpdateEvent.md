> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetOnUpdateEvent

# UploadWidgetOnUpdateEvent

This object is the 1st parameter passed to the `onUpdate` callback in the [Bytescale Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

<a id="syntax"></a>

## Structure

```json
{
  "failedFiles": UploadWidgetFailedFile[],
  "pendingFiles": UploadWidgetPendingFile[],
  "uploadedFiles": UploadWidgetResult[]
}
```

<a id="example"></a>

## Example

```json
{
  "failedFiles": [
    {}
  ],
  "pendingFiles": [
    {
      "progress": 2,
      "status": "AwaitingUserInput"
    }
  ],
  "uploadedFiles": [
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
}
```

<a id="properties"></a>

## Properties

<a id="failedFiles"></a>

### failedFiles Required

Represents a file that failed to upload, either due to client-side validation, server-side validation, or other network failures.

*Type:* [`UploadWidgetFailedFile`](https://www.bytescale.com/docs/types/UploadWidgetFailedFile.md)\[\]

<a id="pendingFiles"></a>

### pendingFiles Required

Represents a file in the [Bytescale Upload Widget](https://www.bytescale.com/docs/upload-widget.md) that hasn't finished uploading.

*Type:* [`UploadWidgetPendingFile`](https://www.bytescale.com/docs/types/UploadWidgetPendingFile.md)\[\]

<a id="uploadedFiles"></a>

### uploadedFiles Required

The result returned by the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

**Note:** the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md) returns an **array** of these items.

*Type:* [`UploadWidgetResult`](https://www.bytescale.com/docs/types/UploadWidgetResult.md)\[\]
