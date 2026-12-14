> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFileBatchParams

# CopyFileBatchParams

Parameter object passed to the [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "accountId": String,
  "copyFileBatchRequest": CopyFileBatchRequest
}
```

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "copyFileBatchRequest": {
    "files": [
      {
        "destination": "/destination/file.txt",
        "source": "/source/file.txt"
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

### copyFileBatchRequest Required

Request body for [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md).

*Type:* [`CopyFileBatchRequest`](https://www.bytescale.com/docs/types/CopyFileBatchRequest.md)
