> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderDetails

# FolderDetails

Full details of a given folder.

<a id="syntax"></a>

## Structure

```json
{
  "folderPath": String,
  "settings": FolderSettings,
  "settingsInherited": FolderSettingsInherited,
  "type": String,
  "virtual": Boolean
}
```

<a id="example"></a>

## Example

```json
{
  "folderPath": "/uploads",
  "settings": {},
  "settingsInherited": {
    "publicPermissions": {
      "folderPath": "/",
      "value": [
        {
          "scope": "Children",
          "permissions": {
            "file": {
              "downloadFile": [
                "*"
              ]
            }
          }
        }
      ]
    },
    "storageLayer": {
      "folderPath": "/",
      "value": {
        "type": "InternalStorageV2"
      }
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

<a id="settingsInherited"></a>

### settingsInherited Required

The [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md) inheritable from the folder's ancestors.

If both the [`settings`](https://www.bytescale.com/docs/types/FolderDetails.md#settings) field and the [`settingsInherited`](https://www.bytescale.com/docs/types/FolderDetails.md#settingsInherited) field define the same setting (e.g. the `storageLayer` setting) then the value from the [`settings`](https://www.bytescale.com/docs/types/FolderDetails.md#settings) field is used for the current folder and its descendants.

*Type:* [`FolderSettingsInherited`](https://www.bytescale.com/docs/types/FolderSettingsInherited.md)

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

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md)
