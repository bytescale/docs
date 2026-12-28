> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFileMetadata

# CopyFileMetadata

Arbitrary JSON to store against the copied file(s) as metadata.

You can retrieve this later via a [GetFileDetails](https://www.bytescale.com/docs/file-api/GetFileDetails.md) request.

<a id="syntax"></a>

## Structure

```json
{
  "merge": Boolean,
  "value": FileMetadata
}
```

<a id="example"></a>

## Example

```json
{
  "merge": true,
  "value": {
    "myCustomField1": true,
    "myCustomField2": {
      "hello": "world"
    },
    "anotherCustomField": 42
  }
}
```

<a id="properties"></a>

## Properties

<a id="merge"></a>

### merge Optional

If `true` then merges [`value`](https://www.bytescale.com/docs/types/CopyFileMetadata.md#value) with the original data, giving precedence to [`value`](https://www.bytescale.com/docs/types/CopyFileMetadata.md#value).

If `false` then uses [`value`](https://www.bytescale.com/docs/types/CopyFileMetadata.md#value) as-is, ignoring the original data.

*Default:* `false`

*Type:* Boolean

<a id="value"></a>

### value Optional

The value to set into the field.

*Default:* empty object / empty array

*Type:* [`FileMetadata`](https://www.bytescale.com/docs/types/FileMetadata.md)

<a id="usages"></a>

## Used by

- [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md) > [CopyFileRequest](https://www.bytescale.com/docs/types/CopyFileRequest.md)
- [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md) > [CopyFileBatchRequest](https://www.bytescale.com/docs/types/CopyFileBatchRequest.md) > [CopyFileRequest](https://www.bytescale.com/docs/types/CopyFileRequest.md)
- [CopyFileBatchParams](https://www.bytescale.com/docs/types/CopyFileBatchParams.md) > [CopyFileBatchRequest](https://www.bytescale.com/docs/types/CopyFileBatchRequest.md) > [CopyFileRequest](https://www.bytescale.com/docs/types/CopyFileRequest.md)
- [CopyFileParams](https://www.bytescale.com/docs/types/CopyFileParams.md) > [CopyFileRequest](https://www.bytescale.com/docs/types/CopyFileRequest.md)
- [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) > [CopyFolderRequest](https://www.bytescale.com/docs/types/CopyFolderRequest.md)
- [CopyFolderBatch](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md) > [CopyFolderBatchRequest](https://www.bytescale.com/docs/types/CopyFolderBatchRequest.md) > [CopyFolderRequest](https://www.bytescale.com/docs/types/CopyFolderRequest.md)
- [CopyFolderBatchParams](https://www.bytescale.com/docs/types/CopyFolderBatchParams.md) > [CopyFolderBatchRequest](https://www.bytescale.com/docs/types/CopyFolderBatchRequest.md) > [CopyFolderRequest](https://www.bytescale.com/docs/types/CopyFolderRequest.md)
- [CopyFolderParams](https://www.bytescale.com/docs/types/CopyFolderParams.md) > [CopyFolderRequest](https://www.bytescale.com/docs/types/CopyFolderRequest.md)
