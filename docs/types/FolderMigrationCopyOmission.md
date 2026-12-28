> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderMigrationCopyOmission

# FolderMigrationCopyOmission

<a id="syntax"></a>

## Structure

```json
{
  "reason": String,
  "source": String
}
```

<a id="example"></a>

## Example

```json
{
  "reason": "SourceNotFound",
  "source": "string"
}
```

<a id="properties"></a>

## Properties

<a id="reason"></a>

### reason Required

*Type:* String

*Value:* `"SourceNotFound"`

<a id="source"></a>

### source Required

*Type:* String

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md) > [FolderMigrationCopy](https://www.bytescale.com/docs/types/FolderMigrationCopy.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md) > [FolderMigrationCopy](https://www.bytescale.com/docs/types/FolderMigrationCopy.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md) > [FolderMigrationCopy](https://www.bytescale.com/docs/types/FolderMigrationCopy.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md) > [FolderMigrationCopy](https://www.bytescale.com/docs/types/FolderMigrationCopy.md)
