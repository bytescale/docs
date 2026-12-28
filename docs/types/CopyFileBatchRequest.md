> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFileBatchRequest

# CopyFileBatchRequest

Request body for [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md).

<a id="syntax"></a>

## Structure

```json
{
  "files": CopyFileRequest[]
}
```

<a id="example"></a>

## Example

```json
{
  "files": [
    {
      "destination": "/destination/file.txt",
      "source": "/source/file.txt"
    }
  ]
}
```

<a id="properties"></a>

## Properties

<a id="files"></a>

### files Required

Files to copy.

*Type:* [`CopyFileRequest`](https://www.bytescale.com/docs/types/CopyFileRequest.md)\[\]

*Min Items:* 1

*Max Items:* 100

<a id="usages"></a>

## Used by

- [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md)
- [CopyFileBatchParams](https://www.bytescale.com/docs/types/CopyFileBatchParams.md)
