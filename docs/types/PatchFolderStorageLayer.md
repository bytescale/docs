> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PatchFolderStorageLayer

# PatchFolderStorageLayer

Specifies the storage layer to use when creating or updating a folder.

This type must be one of the following types:

---

## Object

This data type specifies the field must be updated.

### Structure

```json
{
  "set": Boolean,
  "value": StorageLayerUpdate
}
```

### Example

```json
{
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
```

### Properties

#### set Required

This field is always `true`. Indicates the property **will** be updated as part of the request, and the property's new value will be `value`.

*Type:* Boolean

*Value:* `true`

#### value Optional

The value to set into the field.

*Type:* [`StorageLayerUpdate`](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)

---

## UnspecifiedFieldValue

This data type specifies no update is to be performed.

*Type:* [`UnspecifiedFieldValue`](https://www.bytescale.com/docs/types/UnspecifiedFieldValue.md)

---

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md)
