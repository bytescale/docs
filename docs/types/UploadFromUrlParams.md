> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadFromUrlParams

# UploadFromUrlParams

Parameter object passed to the [UploadFromUrl](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "uploadFromUrlRequest": UploadFromUrlRequest
}
```

<a id="example"></a>

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "uploadFromUrlRequest": {
    "url": "https://assets.bytescale.com/example.jpg"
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

<a id="uploadFromUrlRequest"></a>

### uploadFromUrlRequest Required

Request body for [UploadFromUrl](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md).

*Type:* [`UploadFromUrlRequest`](https://www.bytescale.com/docs/types/UploadFromUrlRequest.md)
