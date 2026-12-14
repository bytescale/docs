> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PutFolderParams

# PutFolderParams

Parameter object passed to the [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "accountId": String,
  "putFolderRequest": PutFolderRequest
}
```

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "putFolderRequest": {
    "folderPath": "/uploads"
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

### putFolderRequest Required

Request body for [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md).

*Type:* [`PutFolderRequest`](https://www.bytescale.com/docs/types/PutFolderRequest.md)
