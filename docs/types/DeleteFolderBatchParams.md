> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DeleteFolderBatchParams

# DeleteFolderBatchParams

Parameter object passed to the [DeleteFolderBatch](https://www.bytescale.com/docs/folder-api/DeleteFolderBatch.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "accountId": String,
  "deleteFolderBatchRequest": DeleteFolderBatchRequest
}
```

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

## Properties

### accountId Required

Your account ID.

This is visible on the settings page:

[https://www.bytescale.com/dashboard/settings](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

### deleteFolderBatchRequest Required

Request body for [DeleteFolderBatch](https://www.bytescale.com/docs/folder-api/DeleteFolderBatch.md).

*Type:* [`DeleteFolderBatchRequest`](https://www.bytescale.com/docs/types/DeleteFolderBatchRequest.md)
