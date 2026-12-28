> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ErrorResponse

# ErrorResponse

Response body for client-side and server-side errors.

<a id="syntax"></a>

## Structure

```json
{
  "error": {
    "code": String,
    "details": Object,
    "message": String
  }
}
```

<a id="example"></a>

## Example

```json
{
  "error": {
    "code": "error_code",
    "details": {
      "body.fileSize": {
        "message": "min 0",
        "value": -1
      },
      "body.mime": {
        "message": "Not match in '[a-z0-9]+/[a-z0-9]+'",
        "value": "image-jpeg"
      }
    },
    "message": "Error message."
  }
}
```

<a id="properties"></a>

## Properties

<a id="error-code"></a>

### error.code Required

Machine-readable error code.

*Example:* `"error_code"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="error-details"></a>

### error.details Optional

Additional machine-readable details relating to the error.

*Type:* Object

<a id="error-message"></a>

### error.message Required

Human-readable error message.

*Example:* `"Error message."`

*Type:* String

*Min Length:* 1

<a id="usages"></a>

## Used by

- [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md)
- [CancelJob](https://www.bytescale.com/docs/job-api/CancelJob.md)
- [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md)
- [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md)
- [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md)
- [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md)
- [CopyFolderBatch](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md)
- [DeleteFile](https://www.bytescale.com/docs/file-api/DeleteFile.md)
- [DeleteFileBatch](https://www.bytescale.com/docs/file-api/DeleteFileBatch.md)
- [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md)
- [DeleteFolderBatch](https://www.bytescale.com/docs/folder-api/DeleteFolderBatch.md)
- [GetFileDetails](https://www.bytescale.com/docs/file-api/GetFileDetails.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md)
- [GetJob](https://www.bytescale.com/docs/job-api/GetJob.md)
- [GetUploadPart](https://www.bytescale.com/docs/upload-api/GetUploadPart.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md)
- [ListPermanentCache](https://www.bytescale.com/docs/cache-api/ListPermanentCache.md)
- [ListRecentJobs](https://www.bytescale.com/docs/job-api/ListRecentJobs.md)
- [ListUploadParts](https://www.bytescale.com/docs/upload-api/ListUploadParts.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md)
- [ResetCache](https://www.bytescale.com/docs/cache-api/ResetCache.md)
- [UploadFromUrl](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md)
