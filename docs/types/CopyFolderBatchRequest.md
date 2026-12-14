> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFolderBatchRequest

# CopyFolderBatchRequest

Request body for [CopyFolderBatch](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md).

## Structure

```json
{
  "folders": CopyFolderRequest[]
}
```

## Example

```json
{
  "folders": [
    {
      "destination": "/destination/folder",
      "source": "/source/folder",
      "recursive": true
    }
  ]
}
```

## Properties

### folders Required

Folders to copy.

*Type:* [`CopyFolderRequest`](https://www.bytescale.com/docs/types/CopyFolderRequest.md)\[\]

*Min Items:* 1

*Max Items:* 100

## Used by

- [CopyFolderBatch](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md)
- [CopyFolderBatchParams](https://www.bytescale.com/docs/types/CopyFolderBatchParams.md)
