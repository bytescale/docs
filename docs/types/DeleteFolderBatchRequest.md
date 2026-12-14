> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DeleteFolderBatchRequest

# DeleteFolderBatchRequest

Request body for [DeleteFolderBatch](https://www.bytescale.com/docs/folder-api/DeleteFolderBatch.md).

## Structure

```json
{
  "folders": DeleteFolderRequest[]
}
```

## Example

```json
{
  "folders": [
    {
      "deleteFiles": true,
      "deleteVirtualFolders": true,
      "folderPath": "/uploads",
      "recursive": true
    }
  ]
}
```

## Properties

### folders Required

Folders to delete.

*Type:* [`DeleteFolderRequest`](https://www.bytescale.com/docs/types/DeleteFolderRequest.md)\[\]

*Min Items:* 1

*Max Items:* 1000

## Used by

- [DeleteFolderBatch](https://www.bytescale.com/docs/folder-api/DeleteFolderBatch.md)
- [DeleteFolderBatchParams](https://www.bytescale.com/docs/types/DeleteFolderBatchParams.md)
