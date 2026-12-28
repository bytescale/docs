> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadPartRange

# UploadPartRange

Specifies the range in the file the [`UploadPart`](https://www.bytescale.com/docs/types/UploadPart.md) represents.

<a id="syntax"></a>

## Structure

```json
{
  "inclusiveEnd": Integer,
  "inclusiveStart": Integer
}
```

<a id="example"></a>

## Example

```json
{
  "inclusiveEnd": 5242879,
  "inclusiveStart": 0
}
```

<a id="properties"></a>

## Properties

<a id="inclusiveEnd"></a>

### inclusiveEnd Required

Position in the file the last byte of this part corresponds to. Value is -1 when the part is empty (i.e. for

uploading empty files).

*Example:* `5242879`

*Type:* Integer

*Minimum:* `-1`

<a id="inclusiveStart"></a>

### inclusiveStart Required

Position in the file the first byte of this part corresponds to.

*Example:* `0`

*Type:* Integer

*Minimum:* `0`

<a id="usages"></a>

## Used by

- [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md) > [BeginMultipartUploadResponse](https://www.bytescale.com/docs/types/BeginMultipartUploadResponse.md) > [UploadPart](https://www.bytescale.com/docs/types/UploadPart.md)
- [GetUploadPart](https://www.bytescale.com/docs/upload-api/GetUploadPart.md) > [UploadPart](https://www.bytescale.com/docs/types/UploadPart.md)
