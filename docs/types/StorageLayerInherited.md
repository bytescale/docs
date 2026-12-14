> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/StorageLayerInherited

# StorageLayerInherited

The storage layer inherited by the current path.

The [`folderPath`](https://www.bytescale.com/docs/types/StorageLayerInherited#folderPath) indicates which folder the storage layer was inherited from.

## Structure

```json
{
  "folderPath": String,
  "value": StorageLayerSummary
}
```

## Example

```json
{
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
```

## Properties

### folderPath Required

Absolute path to a folder. Begins with a `/`. Should not end with a `/`.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### value Required

Storage layer summary information, describing an existing folder's storage layer.

This data type does not contain credentials.

*Type:* [`StorageLayerSummary`](https://www.bytescale.com/docs/types/StorageLayerSummary.md)

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md)
