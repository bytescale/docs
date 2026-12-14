> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadFromUrlParams

# UploadFromUrlParams

Parameter object passed to the [UploadFromUrl](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "accountId": String,
  "uploadFromUrlRequest": UploadFromUrlRequest
}
```

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "uploadFromUrlRequest": {
    "url": "https://assets.bytescale.com/example.jpg"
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

### uploadFromUrlRequest Required

Request body for [UploadFromUrl](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md).

*Type:* [`UploadFromUrlRequest`](https://www.bytescale.com/docs/types/UploadFromUrlRequest.md)
