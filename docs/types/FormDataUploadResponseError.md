> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FormDataUploadResponseError

# FormDataUploadResponseError

Error from a failed [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md) request.

<a id="syntax"></a>

## Structure

```json
{
  "error": {
    "code": String,
    "details": Object,
    "message": String,
    "timestamp": String
  },
  "formDataFieldName": String
}
```

<a id="example"></a>

## Example

```json
{
  "error": {
    "code": "error_code",
    "message": "Error message.",
    "timestamp": "2024-11-14T15:19:29.471Z"
  },
  "formDataFieldName": "file"
}
```

<a id="properties"></a>

## Properties

<a id="error-code"></a>

### error.code Required

Machine-readable error code.

*Example:* `"error_code"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="error-details"></a>

### error.details Optional

Additional machine-readable details relating to the error.

<a id="error-message"></a>

### error.message Required

Human-readable error message.

*Example:* `"Error message."`

*Type:* String

*Min Length:* 1

<a id="error-timestamp"></a>

### error.timestamp Required

Time the error occurred (UTC ISO 8601).

*Example:* `"2024-11-14T15:19:29.471Z"`

*Type:* String

*Length:* 24

<a id="formDataFieldName"></a>

### formDataFieldName Required

The field name that corresponds to this file in the `multipart/form-data` request body.

*Example:* `"file"`

*Type:* String

*Min Length:* 1

<a id="usages"></a>

## Used by

- [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md) > [FormDataUploadResponse](https://www.bytescale.com/docs/types/FormDataUploadResponse.md)
