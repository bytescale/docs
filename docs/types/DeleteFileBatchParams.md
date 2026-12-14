> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DeleteFileBatchParams

# DeleteFileBatchParams

Parameter object passed to the [DeleteFileBatch](https://www.bytescale.com/docs/file-api/DeleteFileBatch.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "accountId": String,
  "deleteFileBatchRequest": DeleteFileBatchRequest
}
```

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "deleteFileBatchRequest": {
    "files": [
      "/uploads/image.jpg"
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

### deleteFileBatchRequest Required

Request body for [DeleteFileBatch](https://www.bytescale.com/docs/file-api/DeleteFileBatch.md).

*Type:* [`DeleteFileBatchRequest`](https://www.bytescale.com/docs/types/DeleteFileBatchRequest.md)
