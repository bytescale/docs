> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderMigrationCopy

# FolderMigrationCopy

<a id="syntax"></a>

## Structure

```json
{
  "error": String,
  "fileCount": Number,
  "filesNotCopied": Number,
  "id": String,
  "jobIds": String[],
  "jobType": String,
  "notCopied": FolderMigrationCopyOmission[],
  "processedFiles": Number,
  "receivedFiles": Number,
  "startedAt": Object,
  "startedBy": String,
  "state": String,
  "succeededAt": Object
}
```

<a id="example"></a>

## Example

```json
{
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
}
```

<a id="properties"></a>

## Properties

<a id="error"></a>

### error Optional

*Type:* String

<a id="fileCount"></a>

### fileCount Optional

The number of files the copy was asked to copy, when known ([Filestack](https://www.bytescale.com/docs/storage/sources/filestack.md) copies list their files up front).

*Type:* Number

<a id="filesNotCopied"></a>

### filesNotCopied Optional

*Type:* Number

<a id="id"></a>

### id Optional

*Type:* String

<a id="jobIds"></a>

### jobIds Required

The copy's jobs, oldest first.

*Example:* `["01ARZ3NDEKTSV4RRFFQ69G5FAV"]`

*Type:* String\[\]

<a id="jobType"></a>

### jobType Required

*Type:* String

*Allowed Values:* `"CopyFileBatchJob"`, `"CopyFolderBatchJob"`

<a id="notCopied"></a>

### notCopied Optional

*Type:* [`FolderMigrationCopyOmission`](https://www.bytescale.com/docs/types/FolderMigrationCopyOmission.md)\[\]

<a id="processedFiles"></a>

### processedFiles Optional

*Type:* Number

<a id="receivedFiles"></a>

### receivedFiles Optional

*Type:* Number

<a id="startedAt"></a>

### startedAt Required

When the copy started, in milliseconds since the Unix epoch.

<a id="startedBy"></a>

### startedBy Required

The user who started it.

*Example:* `"BC8048E8-A6F4-40CD-BFA2-1081049AA1AB"`

*Type:* String

*Length:* 36

<a id="state"></a>

### state Optional

*Type:* String

*Allowed Values:* `"Failed"`, `"Queued"`, `"ReceivingManifest"`, `"Running"`, `"Succeeded"`

<a id="succeededAt"></a>

### succeededAt Optional

When Bytescale verified the copy with no file left behind, in milliseconds since the Unix epoch.

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [FolderMigration](https://www.bytescale.com/docs/types/FolderMigration.md)
