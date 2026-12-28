> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/WebStorageQueryStringParam

# WebStorageQueryStringParam

Matches exactly one query string parameter. The value of the [`name`](https://www.bytescale.com/docs/types/WebStorageQueryStringParam.md#name) field must be URL encoded.

<a id="syntax"></a>

## Structure

```json
{
  "name": String
}
```

<a id="example"></a>

## Example

```json
{
  "name": "hello%20world"
}
```

<a id="properties"></a>

## Properties

<a id="name"></a>

### name Required

Query string parameter name. Must be URL-encoded.

*Example:* `"hello%20world"`

*Type:* String

*Min Length:* 1

*Max Length:* 50

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md) > [WebStorageQueryStringForwarding](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md) > [WebStorageQueryStringForwarding](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md) > [WebStorageQueryStringForwarding](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md) > [WebStorageQueryStringForwarding](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md) > [WebStorageQueryStringForwarding](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md) > [WebStorageQueryStringForwarding](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md) > [WebStorageQueryStringForwarding](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md) > [WebStorageQueryStringForwarding](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md)
