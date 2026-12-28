> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FormDataUploadResponse

# FormDataUploadResponse

Response body for [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md).

<a id="syntax"></a>

## Structure

```json
{
  "errors": FormDataUploadResponseError[],
  "files": FormDataUploadResponseFile[]
}
```

<a id="example"></a>

## Example

```json
{
  "errors": [
    {
      "error": {
        "code": "error_code",
        "message": "Error message.",
        "timestamp": "2024-11-14T15:19:29.471Z"
      },
      "formDataFieldName": "file"
    }
  ],
  "files": [
    {
      "accountId": "YOUR_ACCOUNT_ID",
      "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4",
      "filePath": "/uploads/file.txt",
      "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/file.txt",
      "formDataFieldName": "file"
    }
  ]
}
```

<a id="properties"></a>

## Properties

<a id="errors"></a>

### errors Optional

Error from a failed [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md) request.

*Type:* [`FormDataUploadResponseError`](https://www.bytescale.com/docs/types/FormDataUploadResponseError.md)\[\]

*Min Items:* 1

<a id="files"></a>

### files Optional

File uploaded by a successful [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md) request.

*Type:* [`FormDataUploadResponseFile`](https://www.bytescale.com/docs/types/FormDataUploadResponseFile.md)\[\]

*Min Items:* 1

<a id="usages"></a>

## Used by

- [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md)
