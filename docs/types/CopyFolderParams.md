> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFolderParams

# CopyFolderParams

Parameter object passed to the [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "accountId": String,
  "copyFolderRequest": CopyFolderRequest
}
```

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "copyFolderRequest": {
    "destination": "/destination/folder",
    "source": "/source/folder",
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

### copyFolderRequest Required

Request body for [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md).

*Type:* [`CopyFolderRequest`](https://www.bytescale.com/docs/types/CopyFolderRequest.md)
