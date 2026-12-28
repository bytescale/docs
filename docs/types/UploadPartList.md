> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadPartList

# UploadPartList

Identifies the [`UploadPart`](https://www.bytescale.com/docs/types/UploadPart.md) indexes that still need uploading for an active [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md).

<a id="syntax"></a>

## Structure

```json
{
  "remainingUploadParts": Integer[]
}
```

<a id="example"></a>

## Example

```json
{
  "remainingUploadParts": [
    3,
    4,
    6
  ]
}
```

<a id="properties"></a>

## Properties

<a id="remainingUploadParts"></a>

### remainingUploadParts Required

Indexes of the remaining parts to upload.

These indexes can be used as the `uploadPartIndex` parameter in the [GetUploadPart](https://www.bytescale.com/docs/upload-api/GetUploadPart.md) and [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) endpoints.

*Example:* `[3,4,6]`

*Type:* Integer\[\]

<a id="usages"></a>

## Used by

- [ListUploadParts](https://www.bytescale.com/docs/upload-api/ListUploadParts.md)
