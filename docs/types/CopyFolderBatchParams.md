> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFolderBatchParams

# CopyFolderBatchParams

Parameter object passed to the [CopyFolderBatch](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "copyFolderBatchRequest": CopyFolderBatchRequest
}
```

<a id="example"></a>

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "copyFolderBatchRequest": {
    "folders": [
      {
        "destination": "/destination/folder",
        "source": "/source/folder",
        "recursive": true
      }
    ]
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

<a id="copyFolderBatchRequest"></a>

### copyFolderBatchRequest Required

Request body for [CopyFolderBatch](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md).

*Type:* [`CopyFolderBatchRequest`](https://www.bytescale.com/docs/types/CopyFolderBatchRequest.md)
