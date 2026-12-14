> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ListFolderResponse

# ListFolderResponse

Response body for ListFolderDescendants.

## Structure

```json
{
  "cursor": String,
  "folder": FolderSummary,
  "isPaginationComplete": Boolean,
  "items": ObjectSummary[]
}
```

## Example

```json
{
  "cursor": "/uploads/file.jpg",
  "folder": {
    "folderPath": "/uploads",
    "settings": {
      "description": "This is an example folder description.",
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

## Properties

### cursor Required

Cursor that must be provided to the next request (to continue reading the next page of results).

*Example:* `"/uploads/file.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### folder Required

Summary information about the requested folder.

*Type:* [`FolderSummary`](https://www.bytescale.com/docs/types/FolderSummary.md)

### isPaginationComplete Required

If `true` then paging has completed.

*Type:* Boolean

### items Required

Summary information about each of the folder's descendants (files and folders).

*Type:* [`ObjectSummary`](https://www.bytescale.com/docs/types/ObjectSummary.md)\[\]

## Used by

- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md)
