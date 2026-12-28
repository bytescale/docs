> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFolderParams

# CopyFolderParams

Parameter object passed to the [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "copyFolderRequest": CopyFolderRequest
}
```

<a id="example"></a>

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

<a id="copyFolderRequest"></a>

### copyFolderRequest Required

Request body for [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md).

*Type:* [`CopyFolderRequest`](https://www.bytescale.com/docs/types/CopyFolderRequest.md)
