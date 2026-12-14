> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderSummary

# FolderSummary

Summary information about a folder (a subset of the [`FolderDetails`](https://www.bytescale.com/docs/types/FolderDetails.md) type).

## Structure

```json
{
  "folderPath": String,
  "settings": FolderSettings,
  "type": String,
  "virtual": Boolean
}
```

## Example

```json
{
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
}
```

## Properties

### folderPath Required

This folder's path. Always begins with a `/`.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### settings Required

The folder's settings, including its description, public download permissions, and storage layer.

*Type:* [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md)

### type Required

Indicates this item is a folder (as opposed to a file).

*Type:* String

*Value:* `"Folder"`

### virtual Required

If `true` then the folder was created using the [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) operation.

If `false` then the folder was created automatically as the result of a file upload operation, and will disappear if/when the folder later becomes empty.

*Type:* Boolean

## Used by

- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md)
