> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FormDataUploadResponseFile

# FormDataUploadResponseFile

File uploaded by a successful [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md) request.

<a id="syntax"></a>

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

<a id="example"></a>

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

<a id="etag"></a>

### etag Required

The file's ETag, short for "entity tag", reflects the file's version and changes whenever the file is modified.

*Example:* `"33a64df551425fcc55e4d42a148795d9f25f89d4"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="filePath"></a>

### filePath Required

The file's path.

**We recommend you save this value to your database** (instead of the file's URL).

This value always begins with a `/`.

*Example:* `"/uploads/file.txt"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="fileUrl"></a>

### fileUrl Required

The file's raw URL (i.e. with no file transformations applied).

*Example:* `"https://upcdn.io/A623uY2/raw/uploads/file.txt"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="formDataFieldName"></a>

### formDataFieldName Required

The field name that corresponds to this file in the `multipart/form-data` request body.

*Example:* `"file"`

*Type:* String

*Min Length:* 1

<a id="usages"></a>

## Used by

- [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md) > [FormDataUploadResponse](https://www.bytescale.com/docs/types/FormDataUploadResponse.md)
