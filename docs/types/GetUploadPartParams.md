> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/GetUploadPartParams

# GetUploadPartParams

Parameter object passed to the [GetUploadPart](https://www.bytescale.com/docs/upload-api/GetUploadPart.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "accountId": String,
  "uploadId": String,
  "uploadPartIndex": Integer
}
```

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "uploadId": "Kd759aLFxttm69kZ",
  "uploadPartIndex": 7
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

### uploadId Required

The ID for the [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md).

*Example:* `"Kd759aLFxttm69kZ"`

*Type:* String

*Length:* 16

### uploadPartIndex Required

Index of an uploadable file part.

Can be used as the [`uploadPartIndex`](https://www.bytescale.com/docs/types/GetUploadPartParams#uploadPartIndex) parameter in the [GetUploadPart](https://www.bytescale.com/docs/upload-api/GetUploadPart.md) and [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) operations.

*Example:* `7`

*Type:* Integer

*Minimum:* `0`
