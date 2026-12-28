> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderSettings

# FolderSettings

The folder's settings, including its description, public download permissions, and storage layer.

Any credentials originally saved in the folder's settings — such as AWS credentials for custom S3 buckets — are omitted by this type.

<a id="syntax"></a>

## Structure

```json
{
  "description": String,
  "fallbackChange": FolderFallbackChange,
  "fallbackUsage": FolderFallbackUsage,
  "migration": FolderMigration,
  "publicPermissions": PublicPermissions[],
  "storageLayer": StorageLayerSummary
}
```

<a id="example"></a>

## Example

```json
{
  "description": "This is an example folder description.",
  "fallbackChange": {
    "fallback": "/uploads",
    "previousFallback": "/uploads"
  },
  "fallbackUsage": {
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
  },
  "migration": {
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
  },
  "publicPermissions": [
    {
      "permissions": {
        "file": {
          "downloadFile": [
            "*"
          ]
        }
      },
      "scope": "Children"
    }
  ],
  "storageLayer": {
    "type": "InternalStorageV2"
  }
}
```

<a id="properties"></a>

## Properties

<a id="description"></a>

### description Optional

Folder description.

*Example:* `"This is an example folder description."`

*Type:* String

*Min Length:* 1

*Max Length:* 100

<a id="fallbackChange"></a>

### fallbackChange Optional

When the folder's fallback was last set, changed or removed. Absent if it never has been. Read-only.

*Type:* [`FolderFallbackChange`](https://www.bytescale.com/docs/types/FolderFallbackChange.md)

<a id="fallbackUsage"></a>

### fallbackUsage Optional

Present only on folders whose storage layer has a `fallback`, once a read has fallen back. Read-only.

*Type:* [`FolderFallbackUsage`](https://www.bytescale.com/docs/types/FolderFallbackUsage.md)

<a id="migration"></a>

### migration Optional

Present only on a [migration](https://www.bytescale.com/docs/migrations.md)'s destination folder (the folder that falls back to another folder), once someone has

confirmed a step or started a copy. Read-only.

*Type:* [`FolderMigration`](https://www.bytescale.com/docs/types/FolderMigration.md)

<a id="publicPermissions"></a>

### publicPermissions Optional

Permissions applied to anonymous users who attempt to download files from a folder.

Each folder can declare these permissions via its [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md) object.

*Type:* [`PublicPermissions`](https://www.bytescale.com/docs/types/PublicPermissions.md)\[\]

<a id="storageLayer"></a>

### storageLayer Optional

Storage layer summary information, describing an existing folder's storage layer.

This data type does not contain credentials.

*Type:* [`StorageLayerSummary`](https://www.bytescale.com/docs/types/StorageLayerSummary.md)

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md)
