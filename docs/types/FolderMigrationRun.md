> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderMigrationRun

# FolderMigrationRun

<a id="syntax"></a>

## Structure

```json
{
  "id": String,
  "sourceFolderPath": String,
  "sourceStorageType": String
}
```

<a id="example"></a>

## Example

```json
{
  "id": "string",
  "sourceFolderPath": "/uploads",
  "sourceStorageType": "string"
}
```

<a id="properties"></a>

## Properties

<a id="id"></a>

### id Required

*Type:* String

<a id="sourceFolderPath"></a>

### sourceFolderPath Required

Absolute path to a folder. Begins with a `/`. Should not end with a `/`.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="sourceStorageType"></a>

### sourceStorageType Required

*Type:* String

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
