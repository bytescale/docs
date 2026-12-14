> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ProcessFileAndSaveParams

# ProcessFileAndSaveParams

Parameter object passed to the [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "<transformation-params>": TransformationParams,
  "accountId": String,
  "filePath": String,
  "processFileAndSaveRequest": ProcessFileAndSaveRequest,
  "transformation": String
}
```

## Example

```json
{
  "<transformation-params>": [
    {
      "w": 800,
      "h": 600,
      "fit": "crop"
    }
  ],
  "accountId": "YOUR_ACCOUNT_ID",
  "filePath": "/source/image.jpg",
  "processFileAndSaveRequest": {
    "destination": "/destination/image.jpg"
  },
  "transformation": "image"
}
```

## Properties

### \<transformation-params> Optional

Each [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md) requires additional query string parameters to specify the desired transformation behavior.

For details, refer to the relevant documentation:

- [https://www.bytescale.com/docs/image-processing-api](https://www.bytescale.com/docs/image-processing-api.md)

- [https://www.bytescale.com/docs/video-processing-api](https://www.bytescale.com/docs/video-processing-api.md)

- [https://www.bytescale.com/docs/audio-processing-api](https://www.bytescale.com/docs/audio-processing-api.md)

- [https://www.bytescale.com/docs/archive-processing-api](https://www.bytescale.com/docs/archive-processing-api.md)

- [https://www.bytescale.com/docs/antivirus-api](https://www.bytescale.com/docs/antivirus-api.md)

*Type:* [`TransformationParams`](https://www.bytescale.com/docs/types/TransformationParams.md)

### accountId Required

Your account ID.

This is visible on the settings page:

[https://www.bytescale.com/dashboard/settings](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

### filePath Required

Absolute path to a file. Begins with a `/`.

*Example:* `"/source/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### processFileAndSaveRequest Required

Request body for [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md).

*Type:* [`ProcessFileAndSaveRequest`](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md)

### transformation Required

The name of the [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md) (e.g. `image`, `video`, `audio`) or transformation preset (created in the Bytescale Dashboard) to use when processing the file.

*Example:* `"image"`

*Type:* String

*Min Length:* 1

*Max Length:* 100
