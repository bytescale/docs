> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetOnPreUploadResult

# UploadWidgetOnPreUploadResult

This object should be returned by the `onPreUpload` callback in the [`UploadWidgetConfig`](https://www.bytescale.com/docs/types/UploadWidgetConfig.md).

## Structure

```json
{
  "errorMessage": String,
  "transformedFile": Object
}
```

## Example

```json
{
  "errorMessage": "Uh oh! This file failed our custom validation."
}
```

## Properties

### errorMessage Optional

Validation error to display to the user for this file.

The file will not be uploaded if a value is returned for this field.

*Example:* `"Uh oh! This file failed our custom validation."`

*Type:* String

### transformedFile Optional

An alternative file to upload instead of the original file.
