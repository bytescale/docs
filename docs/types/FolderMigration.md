> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderMigration

# FolderMigration

A [migration](https://www.bytescale.com/docs/migrations.md)'s progress, recorded on its destination folder. Read-only: set

through the [migration](https://www.bytescale.com/docs/migrations.md) endpoint, which records who made each change and when.

<a id="syntax"></a>

## Structure

```json
{
  "copy": FolderMigrationCopy,
  "linksSwitched": FolderMigrationConfirmation,
  "movedTo": String,
  "run": FolderMigrationRun,
  "uploadsMoved": FolderMigrationConfirmation,
  "urlsChecked": FolderMigrationConfirmation
}
```

<a id="example"></a>

## Example

```json
{
  "copy": {
    "error": "string",
    "fileCount": 2,
    "filesNotCopied": 2,
    "id": "string",
    "jobIds": [
      "01ARZ3NDEKTSV4RRFFQ69G5FAV"
    ],
    "jobType": "CopyFileBatchJob",
    "notCopied": [
      {
        "reason": "SourceNotFound",
        "source": "string"
      }
    ],
    "processedFiles": 2,
    "receivedFiles": 2,
    "startedBy": "BC8048E8-A6F4-40CD-BFA2-1081049AA1AB",
    "state": "Failed"
  },
  "linksSwitched": {
    "confirmedBy": "BC8048E8-A6F4-40CD-BFA2-1081049AA1AB"
  },
  "movedTo": "/uploads",
  "run": {
    "id": "string",
    "sourceFolderPath": "/uploads",
    "sourceStorageType": "string"
  },
  "uploadsMoved": {
    "confirmedBy": "BC8048E8-A6F4-40CD-BFA2-1081049AA1AB"
  },
  "urlsChecked": {
    "confirmedBy": "BC8048E8-A6F4-40CD-BFA2-1081049AA1AB"
  }
}
```

<a id="properties"></a>

## Properties

<a id="copy"></a>

### copy Optional

The latest copy from the source folder into the folder that falls back to it.

*Type:* [`FolderMigrationCopy`](https://www.bytescale.com/docs/types/FolderMigrationCopy.md)

<a id="linksSwitched"></a>

### linksSwitched Optional

When someone confirmed the app's links point at Bytescale.

*Type:* [`FolderMigrationConfirmation`](https://www.bytescale.com/docs/types/FolderMigrationConfirmation.md)

<a id="movedTo"></a>

### movedTo Optional

The replacement folder if the record was transferred before the old settings were removed.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="run"></a>

### run Optional

The owning [migration](https://www.bytescale.com/docs/migrations.md) run. Absent on legacy source-owned records.

*Type:* [`FolderMigrationRun`](https://www.bytescale.com/docs/types/FolderMigrationRun.md)

<a id="uploadsMoved"></a>

### uploadsMoved Optional

When someone confirmed the app uploads to Bytescale.

*Type:* [`FolderMigrationConfirmation`](https://www.bytescale.com/docs/types/FolderMigrationConfirmation.md)

<a id="urlsChecked"></a>

### urlsChecked Optional

When someone confirmed Bytescale can serve the app's URLs.

*Type:* [`FolderMigrationConfirmation`](https://www.bytescale.com/docs/types/FolderMigrationConfirmation.md)

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
