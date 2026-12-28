> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetLocale

# UploadWidgetLocale

Text to appear in the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md)'s buttons and other UI elements. Defaults to the EN/US locale.

If you specify a custom locale, you must provide a value for every property in this data structure.

<a id="syntax"></a>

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

<a id="example"></a>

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

<a id="properties"></a>

## Properties

<a id="addAnotherFileBtn"></a>

### addAnotherFileBtn Required

*Example:* `"Add another file..."`

*Type:* String

<a id="addAnotherImageBtn"></a>

### addAnotherImageBtn Required

*Example:* `"Add another image..."`

*Type:* String

<a id="cancelBtn"></a>

### cancelBtn Required

*Example:* `"cancel"`

*Type:* String

<a id="cancelBtnClicked"></a>

### cancelBtnClicked Required

*Example:* `"cancelled"`

*Type:* String

<a id="cancelPreviewBtn"></a>

### cancelPreviewBtn Required

*Example:* `"Cancel"`

*Type:* String

<a id="continueBtn"></a>

### continueBtn Required

*Example:* `"Continue"`

*Type:* String

<a id="cropBtn"></a>

### cropBtn Required

*Example:* `"Crop"`

*Type:* String

<a id="customValidationFailed"></a>

### customValidationFailed Required

*Example:* `"Failed to validate file."`

*Type:* String

<a id="doneBtn"></a>

### doneBtn Required

*Example:* `"Done"`

*Type:* String

<a id="fileSizeLimitPrefix"></a>

### fileSizeLimitPrefix Required

*Example:* `"File size limit:"`

*Type:* String

<a id="finishBtn"></a>

### finishBtn Required

*Example:* `"Finished"`

*Type:* String

<a id="finishBtnIcon"></a>

### finishBtnIcon Required

*Example:* `true`

*Type:* Boolean

<a id="imageCropNumberPrefix"></a>

### imageCropNumberPrefix Required

*Example:* `"Image"`

*Type:* String

<a id="maxFilesReachedPrefix"></a>

### maxFilesReachedPrefix Required

*Example:* `"Maximum number of files:"`

*Type:* String

<a id="maxImagesReachedPrefix"></a>

### maxImagesReachedPrefix Required

*Example:* `"Maximum number of images:"`

*Type:* String

<a id="orDragDropFile"></a>

### orDragDropFile Required

*Example:* `"...or drag and drop a file."`

*Type:* String

<a id="orDragDropFileMulti"></a>

### orDragDropFileMulti Required

*Example:* `"...or drag and drop files."`

*Type:* String

<a id="orDragDropImage"></a>

### orDragDropImage Required

*Example:* `"...or drag and drop an image."`

*Type:* String

<a id="orDragDropImageMulti"></a>

### orDragDropImageMulti Required

*Example:* `"...or drag and drop images."`

*Type:* String

<a id="processingFile"></a>

### processingFile Required

*Example:* `"Processing file..."`

*Type:* String

<a id="removeBtn"></a>

### removeBtn Required

*Example:* `"remove"`

*Type:* String

<a id="removeBtnClicked"></a>

### removeBtnClicked Required

*Example:* `"removed"`

*Type:* String

<a id="retryBtn"></a>

### retryBtn Required

*Example:* `"retry"`

*Type:* String

<a id="retryBtnClicked"></a>

### retryBtnClicked Required

*Example:* `"retried"`

*Type:* String

<a id="submitBtnError"></a>

### submitBtnError Required

*Example:* `"Error!"`

*Type:* String

<a id="submitBtnLoading"></a>

### submitBtnLoading Required

*Example:* `"Please wait..."`

*Type:* String

<a id="unsupportedFileType"></a>

### unsupportedFileType Required

*Example:* `"File type not supported."`

*Type:* String

<a id="uploadFileBtn"></a>

### uploadFileBtn Required

*Example:* `"Upload a File"`

*Type:* String

<a id="uploadFileMultiBtn"></a>

### uploadFileMultiBtn Required

*Example:* `"Upload Files"`

*Type:* String

<a id="uploadImageBtn"></a>

### uploadImageBtn Required

*Example:* `"Upload an Image"`

*Type:* String

<a id="uploadImageMultiBtn"></a>

### uploadImageMultiBtn Required

*Example:* `"Upload Images"`

*Type:* String

<a id="xOfY"></a>

### xOfY Required

*Example:* `"of"`

*Type:* String

<a id="usages"></a>

## Used by

- [UploadWidgetConfig](https://www.bytescale.com/docs/types/UploadWidgetConfig.md)
