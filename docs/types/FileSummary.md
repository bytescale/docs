> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FileSummary

# FileSummary

Summary information about a file (a subset of the [`FileDetails`](https://www.bytescale.com/docs/types/FileDetails.md) type).

<a id="syntax"></a>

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

<a id="example"></a>

## Example

```json
{
  "filePath": "/uploads/image.jpg",
  "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/image.jpg",
  "size": 43182,
  "type": "File"
}
```

<a id="properties"></a>

## Properties

<a id="filePath"></a>

### filePath Required

The file's path.

**We recommend you save this value to your database** (instead of the file's URL).

This value always begins with a `/`.

*Example:* `"/uploads/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="fileUrl"></a>

### fileUrl Required

The file's raw URL (i.e. with no file transformations applied).

*Example:* `"https://upcdn.io/A623uY2/raw/uploads/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="lastModified"></a>

### lastModified Required

Time the file was uploaded or last overwritten. Epoch milliseconds (since midnight 1 January 1970, UTC).

<a id="size"></a>

### size Required

The size of the file in bytes.

*Example:* `43182`

*Type:* Integer

*Minimum:* `0`

<a id="type"></a>

### type Required

*Type:* String

*Value:* `"File"`

<a id="usages"></a>

## Used by

- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md)
