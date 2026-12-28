> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding

# WebStorageQueryStringForwarding

This object is used for the value of the `queryStringForwarding` field on the `WebStorage` object, and defines how user-provided query strings are forwarded to the HTTP origin. If left unset, no user-provided query strings will be forwarded to the HTTP origin.

**Instructions:**

- To **block all** query string parameters: use `"Whitelist"` with an empty [`parameters`](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md#parameters) array (default if unset).

- To **allow all** query string parameters: use `"Blacklist"` with an empty [`parameters`](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md#parameters) array.

- To **allow some** query string parameters: use either `"Blacklist"` or `"Whitelist"` with one or more [`parameters`](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md#parameters).

<a id="syntax"></a>

## Structure

```json
{
  "parameters": WebStorageQueryStringParam[],
  "type": String
}
```

<a id="example"></a>

## Example

```json
{
  "parameters": [
    {
      "name": "hello%20world"
    }
  ],
  "type": "Blacklist"
}
```

<a id="properties"></a>

## Properties

<a id="parameters"></a>

### parameters Required

Determines which parameters to forward based on the [`type`](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md#type) field:

If `"Whitelist"` is set in the [`type`](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md#type) field:

- Only parameters in this array will be forwarded.

- An empty array prevents all parameters from being forwarded.

If `"Blacklist"` is set in the [`type`](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md#type) field:

- Only parameters in this array will be blocked.

- An empty array allows all parameters to be forwarded.

*Type:* [`WebStorageQueryStringParam`](https://www.bytescale.com/docs/types/WebStorageQueryStringParam.md)\[\]

*Min Items:* 0

*Max Items:* 50

<a id="type"></a>

### type Required

Determines whether the [`parameters`](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md#parameters) array is interpreted as a blacklist or a whitelist.

*Type:* String

*Allowed Values:* `"Blacklist"`, `"Whitelist"`

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md) > [WebStorage](https://www.bytescale.com/docs/types/WebStorage.md)
