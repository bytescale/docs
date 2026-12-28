> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderSettingsInherited

# FolderSettingsInherited

The [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md) inherited by the current path.

If the folder defines its own `settings`, then those will take effect instead of these inherited settings.

Each inherited setting contains a `folderPath` field to indicate which folder the setting was inherited from.

Note: if the requester has insufficient privileges to read a setting, that setting's value will be undefined.

<a id="syntax"></a>

## Structure

```json
{
  "publicPermissions": PublicPermissionsInherited,
  "storageLayer": StorageLayerInherited
}
```

<a id="example"></a>

## Example

```json
{
  "publicPermissions": {
    "folderPath": "/uploads",
    "value": [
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
    ]
  },
  "storageLayer": {
    "folderPath": "/uploads",
    "value": {
      "azureStorage": {
        "accountName": "acmecorp",
        "blobNamePrefix": "an/example/blob",
        "containerName": "my-container"
      },
      "type": "AzureReadOnly",
      "useAbsolutePaths": true
    }
  }
}
```

<a id="properties"></a>

## Properties

<a id="publicPermissions"></a>

### publicPermissions Optional

The public permissions inherited by the current path.

*Type:* [`PublicPermissionsInherited`](https://www.bytescale.com/docs/types/PublicPermissionsInherited.md)

<a id="storageLayer"></a>

### storageLayer Optional

The storage layer inherited by the current path.

*Type:* [`StorageLayerInherited`](https://www.bytescale.com/docs/types/StorageLayerInherited.md)

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md)
