> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ListFolderResponse

# ListFolderResponse

Response body for ListFolderDescendants.

<a id="syntax"></a>

## Structure

```json
{
  "cursor": String,
  "folder": FolderSummary,
  "isPaginationComplete": Boolean,
  "items": ObjectSummary[]
}
```

<a id="example"></a>

## Example

```json
{
  "cursor": "/uploads/file.jpg",
  "folder": {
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
  },
  "isPaginationComplete": true,
  "items": [
    {
      "filePath": "/uploads/image.jpg",
      "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/image.jpg",
      "size": 43182,
      "type": "File"
    }
  ]
}
```

<a id="properties"></a>

## Properties

<a id="cursor"></a>

### cursor Required

Cursor that must be provided to the next request (to continue reading the next page of results).

*Example:* `"/uploads/file.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="folder"></a>

### folder Required

Summary information about the requested folder.

*Type:* [`FolderSummary`](https://www.bytescale.com/docs/types/FolderSummary.md)

<a id="isPaginationComplete"></a>

### isPaginationComplete Required

If `true` then paging has completed.

*Type:* Boolean

<a id="items"></a>

### items Required

Summary information about each of the folder's descendants (files and folders).

*Type:* [`ObjectSummary`](https://www.bytescale.com/docs/types/ObjectSummary.md)\[\]

<a id="usages"></a>

## Used by

- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md)
