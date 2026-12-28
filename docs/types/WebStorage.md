> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/WebStorage

# WebStorage

Storage layer used for serving files from external HTTP origins.

This is a read-only storage layer.

<a id="syntax"></a>

## Structure

```json
{
  "appendQueryString": String,
  "baseUrl": String,
  "queryStringForwarding": WebStorageQueryStringForwarding,
  "type": String
}
```

<a id="example"></a>

## Example

```json
{
  "appendQueryString": "param1=hello%20world&param2=test",
  "baseUrl": "https://images.unsplash.com/",
  "queryStringForwarding": {
    "parameters": [
      {
        "name": "hello%20world"
      }
    ],
    "type": "Blacklist"
  },
  "type": "Web"
}
```

<a id="properties"></a>

## Properties

<a id="appendQueryString"></a>

### appendQueryString Optional

A constant query string to forward to the origin for all HTTP requests.

*Example:* `"param1=hello%20world&param2=test"`

*Type:* String

*Min Length:* 0

*Max Length:* 1000

<a id="baseUrl"></a>

### baseUrl Optional

Base URL to proxy requests to. Should contain a trailing `/`.

If [`baseUrl`](https://www.bytescale.com/docs/types/WebStorage.md#baseUrl) is undefined: then this folder will behave as an open reverse proxy.

**Example 1:** if the [`baseUrl`](https://www.bytescale.com/docs/types/WebStorage.md#baseUrl) is undefined and the folder you're configuring the storage layer on is:

`https://upcdn.io/abc1234/raw/demo`

Then you can issue requests such as:

`https://upcdn.io/abc1234/raw/demo/https://images.unsplash.com/example.jpg`

**Example 2:** if the [`baseUrl`](https://www.bytescale.com/docs/types/WebStorage.md#baseUrl) is:

`https://images.unsplash.com/`

And the folder you're configuring the storage layer on is:

`https://upcdn.io/abc1234/raw/demo`

Then you can issue requests such as:

`https://upcdn.io/abc1234/raw/demo/test/example.jpg`

Which will be routed to the URL:

`https://images.unsplash.com/test/example.jpg`

*Example:* `"https://images.unsplash.com/"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="queryStringForwarding"></a>

### queryStringForwarding Optional

Defines how user-provided query strings are forwarded to the HTTP origin. If left unset, no user-provided query strings will be forwarded to the HTTP origin.

*Type:* [`WebStorageQueryStringForwarding`](https://www.bytescale.com/docs/types/WebStorageQueryStringForwarding.md)

<a id="type"></a>

### type Required

The type of this storage layer.

*Type:* String

*Value:* `"Web"`

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
