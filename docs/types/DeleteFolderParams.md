> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DeleteFolderParams

# DeleteFolderParams

Parameter object passed to the [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "accountId": String,
  "deleteFolderRequest": DeleteFolderRequest
}
```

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

## Properties

### accountId Required

Your account ID.

This is visible on the settings page:

[https://www.bytescale.com/dashboard/settings](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

### deleteFolderRequest Required

Request body for [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md).

*Type:* [`DeleteFolderRequest`](https://www.bytescale.com/docs/types/DeleteFolderRequest.md)
