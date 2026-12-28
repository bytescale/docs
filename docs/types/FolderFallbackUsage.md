> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderFallbackUsage

# FolderFallbackUsage

How many reads this folder has served from its [fallback folder](https://www.bytescale.com/docs/storage/fallback-folders.md) since the fallback was last set or changed, and when

the most recent one was. When no read has fallen back for a while, the files have all been copied across, so the

fallback can be removed.

A read is counted when Bytescale reads the file from the [fallback folder](https://www.bytescale.com/docs/storage/fallback-folders.md), not each time a cached copy is served.

Read-only: set by Bytescale.

<a id="syntax"></a>

## Structure

```json
{
  "dailyReadCounts": FolderFallbackDailyReadCount[],
  "fallback": String,
  "lastReadAt": Object,
  "readCount": Number,
  "recentFiles": FolderFallbackRecentFile[]
}
```

<a id="example"></a>

## Example

```json
{
  "dailyReadCounts": [
    {
      "readCount": 2
    }
  ],
  "fallback": "/uploads",
  "readCount": 2,
  "recentFiles": [
    {
      "filePath": "/uploads/file.jpg",
      "readCount": 2
    }
  ]
}
```

<a id="properties"></a>

## Properties

<a id="dailyReadCounts"></a>

### dailyReadCounts Required

Reads per day (UTC), for up to the last 30 days that had reads, oldest first. Days with no reads are left out.

*Type:* [`FolderFallbackDailyReadCount`](https://www.bytescale.com/docs/types/FolderFallbackDailyReadCount.md)\[\]

<a id="fallback"></a>

### fallback Required

The [fallback folder](https://www.bytescale.com/docs/storage/fallback-folders.md) these reads came from.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="lastReadAt"></a>

### lastReadAt Required

When the most recent read fell back, in milliseconds since the Unix epoch.

<a id="readCount"></a>

### readCount Required

How many reads fell back. Counted in batches, so it can lag by a few seconds.

*Type:* Number

<a id="recentFiles"></a>

### recentFiles Required

Up to 10 files most recently read through the fallback, most recent first. Once every file has been copied into

this folder, a file listed here is one that was not. Web locators are omitted from recent history for privacy.

*Type:* [`FolderFallbackRecentFile`](https://www.bytescale.com/docs/types/FolderFallbackRecentFile.md)\[\]

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
