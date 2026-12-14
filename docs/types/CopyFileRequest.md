> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFileRequest

# CopyFileRequest

Request body for [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md).

## Structure

```json
{
  "destination": String,
  "metadata": CopyFileMetadata,
  "source": String,
  "tags": CopyFileTags
}
```

## Example

```json
{
  "destination": "/destination/file.txt",
  "source": "/source/file.txt"
}
```

## Properties

### destination Required

Destination file path.

*Example:* `"/destination/file.txt"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### metadata Optional

Arbitrary JSON to store against the copied file(s) as metadata.

*Type:* [`CopyFileMetadata`](https://www.bytescale.com/docs/types/CopyFileMetadata.md)

### source Required

Source file path.

*Example:* `"/source/file.txt"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### tags Optional

File tags to store against the copied file(s).

*Type:* [`CopyFileTags`](https://www.bytescale.com/docs/types/CopyFileTags.md)

## Used by

- [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md)
- [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md) > [CopyFileBatchRequest](https://www.bytescale.com/docs/types/CopyFileBatchRequest.md)
- [CopyFileBatchParams](https://www.bytescale.com/docs/types/CopyFileBatchParams.md) > [CopyFileBatchRequest](https://www.bytescale.com/docs/types/CopyFileBatchRequest.md)
- [CopyFileParams](https://www.bytescale.com/docs/types/CopyFileParams.md)
