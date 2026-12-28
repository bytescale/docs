> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadPart

# UploadPart

Represents a part of a file to be uploaded as part of a [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md).

Specifies the [`range`](https://www.bytescale.com/docs/types/UploadPart.md#range) of the file that needs uploading, together with an [`uploadUrl`](https://www.bytescale.com/docs/types/UploadPart.md#uploadUrl) of where to PUT those bytes to.

The PUT request to the [`uploadUrl`](https://www.bytescale.com/docs/types/UploadPart.md#uploadUrl) will return an etag response header, which must be provided in a subsequent [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) request.

See: basic file uploads, [multipart file uploads](https://www.bytescale.com/docs/multipart-file-uploads.md).

<a id="syntax"></a>

## Structure

```json
{
  "range": UploadPartRange,
  "uploadId": String,
  "uploadPartIndex": Integer,
  "uploadUrl": String
}
```

<a id="example"></a>

## Example

```json
{
  "range": {
    "inclusiveEnd": 5242879,
    "inclusiveStart": 0
  },
  "uploadId": "Kd759aLFxttm69kZ",
  "uploadPartIndex": 7,
  "uploadUrl": "https://...long-url...x-id=PutObject"
}
```

<a id="properties"></a>

## Properties

<a id="range"></a>

### range Required

Specifies the range in the file the [`UploadPart`](https://www.bytescale.com/docs/types/UploadPart.md) represents.

*Type:* [`UploadPartRange`](https://www.bytescale.com/docs/types/UploadPartRange.md)

<a id="uploadId"></a>

### uploadId Required

The ID for the [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md).

*Example:* `"Kd759aLFxttm69kZ"`

*Type:* String

*Length:* 16

<a id="uploadPartIndex"></a>

### uploadPartIndex Required

Index of an uploadable file part.

Can be used as the [`uploadPartIndex`](https://www.bytescale.com/docs/types/UploadPart.md#uploadPartIndex) parameter in the [GetUploadPart](https://www.bytescale.com/docs/upload-api/GetUploadPart.md) and [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) operations.

*Example:* `7`

*Type:* Integer

*Minimum:* `0`

<a id="uploadUrl"></a>

### uploadUrl Required

Pre-signed upload URL for this part.

You are required to issue a `PUT` to this URL, with the file's bytes as the request body (limited to the range indicated by this upload part).

The `PUT` request will return an `etag` response header, which must be provided in a subsequent [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) request.

*Example:* `"https://...long-url...x-id=PutObject"`

*Type:* String

*Min Length:* 10

<a id="usages"></a>

## Used by

- [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md) > [BeginMultipartUploadResponse](https://www.bytescale.com/docs/types/BeginMultipartUploadResponse.md)
- [GetUploadPart](https://www.bytescale.com/docs/upload-api/GetUploadPart.md)
