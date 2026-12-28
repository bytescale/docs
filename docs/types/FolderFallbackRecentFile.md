> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderFallbackRecentFile

# FolderFallbackRecentFile

<a id="syntax"></a>

## Structure

```json
{
  "filePath": String,
  "lastReadAt": Object,
  "readCount": Number
}
```

<a id="example"></a>

## Example

```json
{
  "filePath": "/uploads/file.jpg",
  "readCount": 2
}
```

<a id="properties"></a>

## Properties

<a id="filePath"></a>

### filePath Required

The path that was requested, in this folder.

*Example:* `"/uploads/file.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="lastReadAt"></a>

### lastReadAt Required

When the file was last read through the fallback, in milliseconds since the Unix epoch.

<a id="readCount"></a>

### readCount Required

How many times the file was read through the fallback since it joined this list.

*Type:* Number

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderFallbackUsage](https://www.bytescale.com/docs/types/FolderFallbackUsage.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderFallbackUsage](https://www.bytescale.com/docs/types/FolderFallbackUsage.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderFallbackUsage](https://www.bytescale.com/docs/types/FolderFallbackUsage.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderFallbackUsage](https://www.bytescale.com/docs/types/FolderFallbackUsage.md)
