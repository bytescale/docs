> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FormDataUploadResponseFile

# FormDataUploadResponseFile

File uploaded by a successful [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md) request.

## Structure

```json
{
  "accountId": String,
  "etag": String,
  "filePath": String,
  "fileUrl": String,
  "formDataFieldName": String
}
```

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4",
  "filePath": "/uploads/file.txt",
  "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/file.txt",
  "formDataFieldName": "file"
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

### etag Required

The file's ETag, short for "entity tag", reflects the file's version and changes whenever the file is modified.

*Example:* `"33a64df551425fcc55e4d42a148795d9f25f89d4"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

### filePath Required

The file's path.

**We recommend you save this value to your database** (instead of the file's URL).

This value always begins with a `/`.

*Example:* `"/uploads/file.txt"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### fileUrl Required

The file's raw URL (i.e. with no file transformations applied).

*Example:* `"https://upcdn.io/A623uY2/raw/uploads/file.txt"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

### formDataFieldName Required

The field name that corresponds to this file in the `multipart/form-data` request body.

*Example:* `"file"`

*Type:* String

*Min Length:* 1

## Used by

- [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md) > [FormDataUploadResponse](https://www.bytescale.com/docs/types/FormDataUploadResponse.md)
