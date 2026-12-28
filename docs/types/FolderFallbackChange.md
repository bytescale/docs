> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderFallbackChange

# FolderFallbackChange

When the folder's fallback was last set, changed or removed. Tells how long reads have been counted through the

current fallback, or how long ago the fallback was removed.

Read-only: set by Bytescale.

<a id="syntax"></a>

## Structure

```json
{
  "changedAt": Object,
  "fallback": String,
  "previousFallback": String
}
```

<a id="example"></a>

## Example

```json
{
  "fallback": "/uploads",
  "previousFallback": "/uploads"
}
```

<a id="properties"></a>

## Properties

<a id="changedAt"></a>

### changedAt Required

When the fallback was set, changed or removed, in milliseconds since the Unix epoch.

<a id="fallback"></a>

### fallback Optional

The [fallback folder](https://www.bytescale.com/docs/storage/fallback-folders.md) after the change. Absent if the change removed the fallback.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="previousFallback"></a>

### previousFallback Optional

The [fallback folder](https://www.bytescale.com/docs/storage/fallback-folders.md) before the change. Absent if the folder had no fallback.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
