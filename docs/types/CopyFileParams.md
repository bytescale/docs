> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFileParams

# CopyFileParams

Parameter object passed to the [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "copyFileRequest": CopyFileRequest
}
```

<a id="example"></a>

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "copyFileRequest": {
    "destination": "/destination/file.txt",
    "source": "/source/file.txt"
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

<a id="copyFileRequest"></a>

### copyFileRequest Required

Request body for [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md).

*Type:* [`CopyFileRequest`](https://www.bytescale.com/docs/types/CopyFileRequest.md)
