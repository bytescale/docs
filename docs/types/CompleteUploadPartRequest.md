> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CompleteUploadPartRequest

# CompleteUploadPartRequest

Request body for [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md).

<a id="syntax"></a>

## Structure

```json
{
  "etag": String
}
```

<a id="example"></a>

## Example

```json
{
  "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4"
}
```

<a id="properties"></a>

## Properties

<a id="etag"></a>

### etag Required

The value of the `etag` HTTP response header received from the `PUT` request that uploaded this part of the file.

*Example:* `"33a64df551425fcc55e4d42a148795d9f25f89d4"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="usages"></a>

## Used by

- [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md)
- [CompleteUploadPartParams](https://www.bytescale.com/docs/types/CompleteUploadPartParams.md)
