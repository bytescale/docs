> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseSync

# ProcessFileAndSaveResponseSync

Response body for [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) operations where the [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md) operation is synchronous (e.g. an image processing job).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "async": Boolean,
  "filePath": String,
  "fileUrl": String,
  "summary": TransformationSummary
}
```

<a id="example"></a>

## Example

```json
{
  "async": false,
  "accountId": "A623uY2",
  "filePath": "/my-processed-image.jpg",
  "fileUrl": "https://upcdn.io/A623uY2/raw/my-processed-image.jpg"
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

<a id="async"></a>

### async Required

False for synchronous file processing operations (e.g. image processing).

For synchronous operations, the response body will contain links to the transformed file.

*Type:* Boolean

*Value:* `false`

<a id="filePath"></a>

### filePath Required

The [`filePath`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseSync.md#filePath) of the transformed file.

If the transformation produces multiple artifacts, each artifact will be created as a child of this path.

*Example:* `"/my-processed-image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="fileUrl"></a>

### fileUrl Required

The [`fileUrl`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseSync.md#fileUrl) of the transformed file.

If the transformation produces multiple artifacts, each artifact will be created as a child of this URL.

We recommend saving the [`filePath`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseSync.md#filePath) to your database instead of the [`fileUrl`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseSync.md#fileUrl).

*Example:* `"https://upcdn.io/A623uY2/raw/my-processed-image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="summary"></a>

### summary Optional

Contains the contents of the file referenced by the [`filePath`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseSync.md#filePath).

For some transformations, the [`summary`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseSync.md#summary) may contain links to other artifacts produced by the transformation. These artifacts can be accessed by appending the artifact's path to the [`filePath`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseSync.md#filePath) and [`fileUrl`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseSync.md#fileUrl) field values above.

This field is only present when the [`filePath`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseSync.md#filePath) references a JSON file.

*Type:* [`TransformationSummary`](https://www.bytescale.com/docs/types/TransformationSummary.md)

<a id="usages"></a>

## Used by

- [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) > [ProcessFileAndSaveResponse](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponse.md)
