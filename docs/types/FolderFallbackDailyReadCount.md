> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderFallbackDailyReadCount

# FolderFallbackDailyReadCount

<a id="syntax"></a>

## Structure

```json
{
  "day": Object,
  "readCount": Number
}
```

<a id="properties"></a>

## Properties

<a id="day"></a>

### day Required

The start of the day (00:00 UTC), in milliseconds since the Unix epoch.

<a id="readCount"></a>

### readCount Required

How many reads fell back that day.

*Type:* Number

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderFallbackUsage](https://www.bytescale.com/docs/types/FolderFallbackUsage.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderFallbackUsage](https://www.bytescale.com/docs/types/FolderFallbackUsage.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderFallbackUsage](https://www.bytescale.com/docs/types/FolderFallbackUsage.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderFallbackUsage](https://www.bytescale.com/docs/types/FolderFallbackUsage.md)
