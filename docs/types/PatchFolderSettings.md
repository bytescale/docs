> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PatchFolderSettings

# PatchFolderSettings

Specifies the folder settings to use when creating or updating a folder.

<a id="syntax"></a>

## Structure

```json
{
  "description": PatchFolderDescription,
  "publicPermissions": PatchFolderPublicPermissions,
  "storageLayer": PatchFolderStorageLayer
}
```

<a id="example"></a>

## Example

```json
{
  "description": {
    "set": true,
    "value": "This is an example folder description."
  },
  "publicPermissions": {
    "set": true,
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
    "set": true,
    "value": {
      "azureStorage": {
        "accountName": "acmecorp",
        "blobNamePrefix": "an/example/blob",
        "containerName": "my-container"
      },
      "credentials": {
        "sasToken": "param1=hello%20world&param2=test"
      },
      "type": "AzureReadOnly",
      "useAbsolutePaths": true
    }
  }
}
```

<a id="properties"></a>

## Properties

<a id="description"></a>

### description Optional

Specifies the folder description to use when creating or updating a folder.

*Type:* [`PatchFolderDescription`](https://www.bytescale.com/docs/types/PatchFolderDescription.md)

<a id="publicPermissions"></a>

### publicPermissions Optional

Specifies the public permissions to use when creating or updating a folder.

*Type:* [`PatchFolderPublicPermissions`](https://www.bytescale.com/docs/types/PatchFolderPublicPermissions.md)

<a id="storageLayer"></a>

### storageLayer Optional

Specifies the storage layer to use when creating or updating a folder.

*Type:* [`PatchFolderStorageLayer`](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md)

<a id="usages"></a>

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md)
