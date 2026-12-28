> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CompleteUploadPartParams

# CompleteUploadPartParams

Parameter object passed to the [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "completeUploadPartRequest": CompleteUploadPartRequest,
  "uploadId": String,
  "uploadPartIndex": Integer
}
```

<a id="example"></a>

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "completeUploadPartRequest": {
    "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4"
  },
  "uploadId": "Kd759aLFxttm69kZ",
  "uploadPartIndex": 7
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

<a id="completeUploadPartRequest"></a>

### completeUploadPartRequest Required

Request body for [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md).

*Type:* [`CompleteUploadPartRequest`](https://www.bytescale.com/docs/types/CompleteUploadPartRequest.md)

<a id="uploadId"></a>

### uploadId Required

The ID for the [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md).

*Example:* `"Kd759aLFxttm69kZ"`

*Type:* String

*Length:* 16

<a id="uploadPartIndex"></a>

### uploadPartIndex Required

Index of an uploadable file part.

Can be used as the [`uploadPartIndex`](https://www.bytescale.com/docs/types/CompleteUploadPartParams.md#uploadPartIndex) parameter in the [GetUploadPart](https://www.bytescale.com/docs/upload-api/GetUploadPart.md) and [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) operations.

*Example:* `7`

*Type:* Integer

*Minimum:* `0`
