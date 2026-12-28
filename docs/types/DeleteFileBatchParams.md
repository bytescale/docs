> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DeleteFileBatchParams

# DeleteFileBatchParams

Parameter object passed to the [DeleteFileBatch](https://www.bytescale.com/docs/file-api/DeleteFileBatch.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "deleteFileBatchRequest": DeleteFileBatchRequest
}
```

<a id="example"></a>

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

<a id="deleteFileBatchRequest"></a>

### deleteFileBatchRequest Required

Request body for [DeleteFileBatch](https://www.bytescale.com/docs/file-api/DeleteFileBatch.md).

*Type:* [`DeleteFileBatchRequest`](https://www.bytescale.com/docs/types/DeleteFileBatchRequest.md)
