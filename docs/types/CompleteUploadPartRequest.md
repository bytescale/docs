> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CompleteUploadPartRequest

# CompleteUploadPartRequest

Request body for [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md).

## Structure

```json
{
  "etag": String
}
```

## Example

```json
{
  "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4"
}
```

## Properties

### etag Required

The value of the `etag` HTTP response header received from the `PUT` request that uploaded this part of the file.

*Example:* `"33a64df551425fcc55e4d42a148795d9f25f89d4"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

## Used by

- [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md)
- [CompleteUploadPartParams](https://www.bytescale.com/docs/types/CompleteUploadPartParams.md)
