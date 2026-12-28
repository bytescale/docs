> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/AzureReadOnlyStorageWithoutCredentials

# AzureReadOnlyStorageWithoutCredentials

The same data structure as [`AzureReadOnlyStorage`](https://www.bytescale.com/docs/types/AzureReadOnlyStorage.md), but with all AWS credentials removed.

<a id="syntax"></a>

## Structure

```json
{
  "azureStorage": {
    "accountName": String,
    "blobNamePrefix": String,
    "containerName": String
  },
  "type": String,
  "useAbsolutePaths": Boolean
}
```

<a id="example"></a>

## Example

```json
{
  "azureStorage": {
    "accountName": "acmecorp",
    "blobNamePrefix": "an/example/blob",
    "containerName": "my-container"
  },
  "type": "AzureReadOnly",
  "useAbsolutePaths": true
}
```

<a id="properties"></a>

## Properties

<a id="azureStorage-accountName"></a>

### azureStorage.accountName Required

[Azure Storage](https://www.bytescale.com/docs/storage/sources/azure-storage.md) account name.

*Example:* `"acmecorp"`

*Type:* String

*Min Length:* 3

*Max Length:* 24

<a id="azureStorage-blobNamePrefix"></a>

### azureStorage.blobNamePrefix Required

[Azure Storage](https://www.bytescale.com/docs/storage/sources/azure-storage.md) BLOB name prefix.

*Example:* `"an/example/blob"`

*Type:* String

*Min Length:* 0

*Max Length:* 1024

<a id="azureStorage-containerName"></a>

### azureStorage.containerName Required

[Azure Storage](https://www.bytescale.com/docs/storage/sources/azure-storage.md) container name.

*Example:* `"my-container"`

*Type:* String

*Min Length:* 3

*Max Length:* 63

<a id="type"></a>

### type Required

*Type:* String

*Value:* `"AzureReadOnly"`

<a id="useAbsolutePaths"></a>

### useAbsolutePaths Required

*Type:* Boolean

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
