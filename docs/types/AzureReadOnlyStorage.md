> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/AzureReadOnlyStorage

# AzureReadOnlyStorage

<a id="syntax"></a>

## Structure

```json
{
  "azureStorage": {
    "accountName": String,
    "blobNamePrefix": String,
    "containerName": String
  },
  "credentials": {
    "sasToken": String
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
  "credentials": {
    "sasToken": "param1=hello%20world&param2=test"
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

<a id="credentials-sasToken"></a>

### credentials.sasToken Required

Query string without the leading "?" character.

*Example:* `"param1=hello%20world&param2=test"`

*Type:* String

*Min Length:* 0

*Max Length:* 1000

<a id="type"></a>

### type Required

*Type:* String

*Value:* `"AzureReadOnly"`

<a id="useAbsolutePaths"></a>

### useAbsolutePaths Required

*Type:* Boolean

<a id="usages"></a>

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
