> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderSummary

# FolderSummary

Summary information about a folder (a subset of the [`FolderDetails`](https://www.bytescale.com/docs/types/FolderDetails.md) type).

<a id="syntax"></a>

## Structure

```json
{
  "folderPath": String,
  "settings": FolderSettings,
  "type": String,
  "virtual": Boolean
}
```

<a id="example"></a>

## Example

```json
{
  "folderPath": "/uploads",
  "settings": {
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
  },
  "type": "Folder",
  "virtual": true
}
```

<a id="properties"></a>

## Properties

<a id="folderPath"></a>

### folderPath Required

This folder's path. Always begins with a `/`.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="settings"></a>

### settings Required

The folder's settings, including its description, public download permissions, and storage layer.

*Type:* [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md)

<a id="type"></a>

### type Required

Indicates this item is a folder (as opposed to a file).

*Type:* String

*Value:* `"Folder"`

<a id="virtual"></a>

### virtual Required

If `true` then the folder was created using the [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) operation.

If `false` then the folder was created automatically as the result of a file upload operation, and will disappear if/when the folder later becomes empty.

*Type:* Boolean

<a id="usages"></a>

## Used by

- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md)
