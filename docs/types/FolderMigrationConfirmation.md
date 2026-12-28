> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderMigrationConfirmation

# FolderMigrationConfirmation

<a id="syntax"></a>

## Structure

```json
{
  "confirmedAt": Object,
  "confirmedBy": String
}
```

<a id="example"></a>

## Example

```json
{
  "confirmedBy": "BC8048E8-A6F4-40CD-BFA2-1081049AA1AB"
}
```

<a id="properties"></a>

## Properties

<a id="confirmedAt"></a>

### confirmedAt Required

When, in milliseconds since the Unix epoch.

<a id="confirmedBy"></a>

### confirmedBy Required

The user who confirmed it.

*Example:* `"BC8048E8-A6F4-40CD-BFA2-1081049AA1AB"`

*Type:* String

*Length:* 36

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
