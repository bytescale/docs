> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CompleteMultipartUploadResponseCompleted

# CompleteMultipartUploadResponseCompleted

Response body for [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) when the final upload part is marked as completed.

## Structure

```json
{
  "etag": String,
  "status": String
}
```

## Example

```json
{
  "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4",
  "status": "Completed"
}
```

## Properties

### etag Required

The file's ETag, short for "entity tag", reflects the file's version and changes whenever the file is modified.

*Example:* `"33a64df551425fcc55e4d42a148795d9f25f89d4"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

### status Required

*Type:* String

*Value:* `"Completed"`

## Used by

- [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) > [CompleteMultipartUploadResponse](https://www.bytescale.com/docs/types/CompleteMultipartUploadResponse.md)
