> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FileMetadata

# FileMetadata

The file metadata specified in the original upload request as a JSON object.

<a id="syntax"></a>

## Structure

```json
Arbitrary JSON Object
```

<a id="example"></a>

## Example

```json
{
  "myCustomField1": true,
  "myCustomField2": {
    "hello": "world"
  },
  "anotherCustomField": 42
}
```

<a id="usages"></a>

## Used by

- [BasicUpload](https://www.bytescale.com/docs/upload-api/BasicUpload.md)
- [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md) > [BeginMultipartUploadRequest](https://www.bytescale.com/docs/types/BeginMultipartUploadRequest.md)
- [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md) > [BeginMultipartUploadResponse](https://www.bytescale.com/docs/types/BeginMultipartUploadResponse.md) > [FileDetails](https://www.bytescale.com/docs/types/FileDetails.md)
- [BeginMultipartUploadParams](https://www.bytescale.com/docs/types/BeginMultipartUploadParams.md) > [BeginMultipartUploadRequest](https://www.bytescale.com/docs/types/BeginMultipartUploadRequest.md)
- [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md) > [CopyFileRequest](https://www.bytescale.com/docs/types/CopyFileRequest.md) > [CopyFileMetadata](https://www.bytescale.com/docs/types/CopyFileMetadata.md)
- [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md) > [CopyFileBatchRequest](https://www.bytescale.com/docs/types/CopyFileBatchRequest.md) > [CopyFileRequest](https://www.bytescale.com/docs/types/CopyFileRequest.md) > [CopyFileMetadata](https://www.bytescale.com/docs/types/CopyFileMetadata.md)
- [CopyFileBatchParams](https://www.bytescale.com/docs/types/CopyFileBatchParams.md) > [CopyFileBatchRequest](https://www.bytescale.com/docs/types/CopyFileBatchRequest.md) > [CopyFileRequest](https://www.bytescale.com/docs/types/CopyFileRequest.md) > [CopyFileMetadata](https://www.bytescale.com/docs/types/CopyFileMetadata.md)
- [CopyFileParams](https://www.bytescale.com/docs/types/CopyFileParams.md) > [CopyFileRequest](https://www.bytescale.com/docs/types/CopyFileRequest.md) > [CopyFileMetadata](https://www.bytescale.com/docs/types/CopyFileMetadata.md)
- [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) > [CopyFolderRequest](https://www.bytescale.com/docs/types/CopyFolderRequest.md) > [CopyFileMetadata](https://www.bytescale.com/docs/types/CopyFileMetadata.md)
- [CopyFolderBatch](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md) > [CopyFolderBatchRequest](https://www.bytescale.com/docs/types/CopyFolderBatchRequest.md) > [CopyFolderRequest](https://www.bytescale.com/docs/types/CopyFolderRequest.md) > [CopyFileMetadata](https://www.bytescale.com/docs/types/CopyFileMetadata.md)
- [CopyFolderBatchParams](https://www.bytescale.com/docs/types/CopyFolderBatchParams.md) > [CopyFolderBatchRequest](https://www.bytescale.com/docs/types/CopyFolderBatchRequest.md) > [CopyFolderRequest](https://www.bytescale.com/docs/types/CopyFolderRequest.md) > [CopyFileMetadata](https://www.bytescale.com/docs/types/CopyFileMetadata.md)
- [CopyFolderParams](https://www.bytescale.com/docs/types/CopyFolderParams.md) > [CopyFolderRequest](https://www.bytescale.com/docs/types/CopyFolderRequest.md) > [CopyFileMetadata](https://www.bytescale.com/docs/types/CopyFileMetadata.md)
- [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md)
- [GetFileDetails](https://www.bytescale.com/docs/file-api/GetFileDetails.md) > [FileDetails](https://www.bytescale.com/docs/types/FileDetails.md)
- [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) > [ProcessFileAndSaveRequest](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md) > [ProcessedFileMetadata](https://www.bytescale.com/docs/types/ProcessedFileMetadata.md)
- [ProcessFileAndSaveParams](https://www.bytescale.com/docs/types/ProcessFileAndSaveParams.md) > [ProcessFileAndSaveRequest](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md) > [ProcessedFileMetadata](https://www.bytescale.com/docs/types/ProcessedFileMetadata.md)
- [UploadFromUrl](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md) > [UploadFromUrlRequest](https://www.bytescale.com/docs/types/UploadFromUrlRequest.md)
- [UploadFromUrlParams](https://www.bytescale.com/docs/types/UploadFromUrlParams.md) > [UploadFromUrlRequest](https://www.bytescale.com/docs/types/UploadFromUrlRequest.md)
- [UploadManagerParams](https://www.bytescale.com/docs/types/UploadManagerParams.md)
- [UploadWidgetConfig](https://www.bytescale.com/docs/types/UploadWidgetConfig.md)
- [UploadWidgetOnUpdateEvent](https://www.bytescale.com/docs/types/UploadWidgetOnUpdateEvent.md) > [UploadWidgetResult](https://www.bytescale.com/docs/types/UploadWidgetResult.md) > [UploadedFile](https://www.bytescale.com/docs/types/UploadedFile.md)
