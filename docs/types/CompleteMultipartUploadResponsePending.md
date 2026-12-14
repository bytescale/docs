> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CompleteMultipartUploadResponsePending

# CompleteMultipartUploadResponsePending

Response body for [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) when additional upload parts still need to be marked as completed.

## Structure

```json
{
  "status": String
}
```

## Example

```json
{
  "status": "Pending"
}
```

## Properties

### status Required

*Type:* String

*Value:* `"Pending"`

## Used by

- [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) > [CompleteMultipartUploadResponse](https://www.bytescale.com/docs/types/CompleteMultipartUploadResponse.md)
