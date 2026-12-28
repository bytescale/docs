> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DeleteFolderParams

# DeleteFolderParams

Parameter object passed to the [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "deleteFolderRequest": DeleteFolderRequest
}
```

<a id="example"></a>

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "deleteFolderRequest": {
    "deleteFiles": true,
    "deleteVirtualFolders": true,
    "folderPath": "/uploads",
    "recursive": true
  }
}
```

<a id="properties"></a>

## Properties

<a id="accountId"></a>

### accountId Required

Your account ID.

This is visible on the settings page:

[Bytescale Dashboard](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

<a id="deleteFolderRequest"></a>

### deleteFolderRequest Required

Request body for [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md).

*Type:* [`DeleteFolderRequest`](https://www.bytescale.com/docs/types/DeleteFolderRequest.md)
