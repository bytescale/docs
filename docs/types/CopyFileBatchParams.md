> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFileBatchParams

# CopyFileBatchParams

Parameter object passed to the [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "copyFileBatchRequest": CopyFileBatchRequest
}
```

<a id="example"></a>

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

<a id="copyFileBatchRequest"></a>

### copyFileBatchRequest Required

Request body for [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md).

*Type:* [`CopyFileBatchRequest`](https://www.bytescale.com/docs/types/CopyFileBatchRequest.md)
