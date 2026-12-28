> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DeleteFolderBatchParams

# DeleteFolderBatchParams

Parameter object passed to the [DeleteFolderBatch](https://www.bytescale.com/docs/folder-api/DeleteFolderBatch.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "deleteFolderBatchRequest": DeleteFolderBatchRequest
}
```

<a id="example"></a>

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "deleteFolderBatchRequest": {
    "folders": [
      {
        "deleteFiles": true,
        "deleteVirtualFolders": true,
        "folderPath": "/uploads",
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

<a id="deleteFolderBatchRequest"></a>

### deleteFolderBatchRequest Required

Request body for [DeleteFolderBatch](https://www.bytescale.com/docs/folder-api/DeleteFolderBatch.md).

*Type:* [`DeleteFolderBatchRequest`](https://www.bytescale.com/docs/types/DeleteFolderBatchRequest.md)
