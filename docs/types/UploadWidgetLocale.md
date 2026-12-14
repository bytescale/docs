> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetLocale

# UploadWidgetLocale

Text to appear in the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md)'s buttons and other UI elements. Defaults to the EN/US locale.

If you specify a custom locale, you must provide a value for every property in this data structure.

## Structure

```json
{
  "addAnotherFileBtn": String,
  "addAnotherImageBtn": String,
  "cancelBtn": String,
  "cancelBtnClicked": String,
  "cancelPreviewBtn": String,
  "continueBtn": String,
  "cropBtn": String,
  "customValidationFailed": String,
  "doneBtn": String,
  "fileSizeLimitPrefix": String,
  "finishBtn": String,
  "finishBtnIcon": Boolean,
  "imageCropNumberPrefix": String,
  "maxFilesReachedPrefix": String,
  "maxImagesReachedPrefix": String,
  "orDragDropFile": String,
  "orDragDropFileMulti": String,
  "orDragDropImage": String,
  "orDragDropImageMulti": String,
  "processingFile": String,
  "removeBtn": String,
  "removeBtnClicked": String,
  "retryBtn": String,
  "retryBtnClicked": String,
  "submitBtnError": String,
  "submitBtnLoading": String,
  "unsupportedFileType": String,
  "uploadFileBtn": String,
  "uploadFileMultiBtn": String,
  "uploadImageBtn": String,
  "uploadImageMultiBtn": String,
  "xOfY": String
}
```

## Example

```json
{
  "addAnotherFileBtn": "Add another file...",
  "addAnotherImageBtn": "Add another image...",
  "cancelBtn": "cancel",
  "cancelBtnClicked": "cancelled",
  "cancelPreviewBtn": "Cancel",
  "continueBtn": "Continue",
  "cropBtn": "Crop",
  "customValidationFailed": "Failed to validate file.",
  "doneBtn": "Done",
  "fileSizeLimitPrefix": "File size limit:",
  "finishBtn": "Finished",
  "finishBtnIcon": true,
  "imageCropNumberPrefix": "Image",
  "maxFilesReachedPrefix": "Maximum number of files:",
  "maxImagesReachedPrefix": "Maximum number of images:",
  "orDragDropFile": "...or drag and drop a file.",
  "orDragDropFileMulti": "...or drag and drop files.",
  "orDragDropImage": "...or drag and drop an image.",
  "orDragDropImageMulti": "...or drag and drop images.",
  "processingFile": "Processing file...",
  "removeBtn": "remove",
  "removeBtnClicked": "removed",
  "retryBtn": "retry",
  "retryBtnClicked": "retried",
  "submitBtnError": "Error!",
  "submitBtnLoading": "Please wait...",
  "unsupportedFileType": "File type not supported.",
  "uploadFileBtn": "Upload a File",
  "uploadFileMultiBtn": "Upload Files",
  "uploadImageBtn": "Upload an Image",
  "uploadImageMultiBtn": "Upload Images",
  "xOfY": "of"
}
```

## Properties

### addAnotherFileBtn Required

*Example:* `"Add another file..."`

*Type:* String

### addAnotherImageBtn Required

*Example:* `"Add another image..."`

*Type:* String

### cancelBtn Required

*Example:* `"cancel"`

*Type:* String

### cancelBtnClicked Required

*Example:* `"cancelled"`

*Type:* String

### cancelPreviewBtn Required

*Example:* `"Cancel"`

*Type:* String

### continueBtn Required

*Example:* `"Continue"`

*Type:* String

### cropBtn Required

*Example:* `"Crop"`

*Type:* String

### customValidationFailed Required

*Example:* `"Failed to validate file."`

*Type:* String

### doneBtn Required

*Example:* `"Done"`

*Type:* String

### fileSizeLimitPrefix Required

*Example:* `"File size limit:"`

*Type:* String

### finishBtn Required

*Example:* `"Finished"`

*Type:* String

### finishBtnIcon Required

*Example:* `true`

*Type:* Boolean

### imageCropNumberPrefix Required

*Example:* `"Image"`

*Type:* String

### maxFilesReachedPrefix Required

*Example:* `"Maximum number of files:"`

*Type:* String

### maxImagesReachedPrefix Required

*Example:* `"Maximum number of images:"`

*Type:* String

### orDragDropFile Required

*Example:* `"...or drag and drop a file."`

*Type:* String

### orDragDropFileMulti Required

*Example:* `"...or drag and drop files."`

*Type:* String

### orDragDropImage Required

*Example:* `"...or drag and drop an image."`

*Type:* String

### orDragDropImageMulti Required

*Example:* `"...or drag and drop images."`

*Type:* String

### processingFile Required

*Example:* `"Processing file..."`

*Type:* String

### removeBtn Required

*Example:* `"remove"`

*Type:* String

### removeBtnClicked Required

*Example:* `"removed"`

*Type:* String

### retryBtn Required

*Example:* `"retry"`

*Type:* String

### retryBtnClicked Required

*Example:* `"retried"`

*Type:* String

### submitBtnError Required

*Example:* `"Error!"`

*Type:* String

### submitBtnLoading Required

*Example:* `"Please wait..."`

*Type:* String

### unsupportedFileType Required

*Example:* `"File type not supported."`

*Type:* String

### uploadFileBtn Required

*Example:* `"Upload a File"`

*Type:* String

### uploadFileMultiBtn Required

*Example:* `"Upload Files"`

*Type:* String

### uploadImageBtn Required

*Example:* `"Upload an Image"`

*Type:* String

### uploadImageMultiBtn Required

*Example:* `"Upload Images"`

*Type:* String

### xOfY Required

*Example:* `"of"`

*Type:* String

## Used by

- [UploadWidgetConfig](https://www.bytescale.com/docs/types/UploadWidgetConfig.md)
