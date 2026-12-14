> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FileSummary

# FileSummary

Summary information about a file (a subset of the [`FileDetails`](https://www.bytescale.com/docs/types/FileDetails.md) type).

## Structure

```json
{
  "filePath": String,
  "fileUrl": String,
  "lastModified": Object,
  "size": Integer,
  "type": String
}
```

## Example

```json
{
  "filePath": "/uploads/image.jpg",
  "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/image.jpg",
  "size": 43182,
  "type": "File"
}
```

## Properties

### filePath Required

The file's path.

**We recommend you save this value to your database** (instead of the file's URL).

This value always begins with a `/`.

*Example:* `"/uploads/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### fileUrl Required

The file's raw URL (i.e. with no file transformations applied).

*Example:* `"https://upcdn.io/A623uY2/raw/uploads/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

### lastModified Required

Time the file was uploaded or last overwritten. Epoch milliseconds (since midnight 1 January 1970, UTC).

### size Required

The size of the file in bytes.

*Example:* `43182`

*Type:* Integer

*Minimum:* `0`

### type Required

*Type:* String

*Value:* `"File"`

## Used by

- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md)
