> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/TransformationParams

# TransformationParams

Transformation parameters provided to a Bytescale [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md).

**Array support:**

Arrays are specified by repeating the same parameter name multiple times on the querystring.

For example, the following querystring declares a `file` parameter as an array containing two values (`/file1.txt` and `/file2.txt`):

`?file=/file1.txt&file=/file2.txt`

The [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md) and the [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) request body (the `extendedParams` field) also support arrays of transformation parameters. These are specified by providing an array of objects as the field value instead of an object, for example:

`transformationParams: [{ file: "/file1.txt" }, { file: "/file2.txt" }]`

This structure allows parameter groups to be retained, which is important for certain transformations. For example, the [Video Processing API](https://www.bytescale.com/docs/video-processing-api.md) allows developers to specify multiple clusters of `w`, `h` and `q` parameters when specifying the Adaptive Bitrate (ABR) variants in an HTTP Live Streaming (HLS) output video.

**Parameters are order sensitive:**

The order of the parameters may be important. Please refer to the documentation of each [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md) for more information.

**Maximum URL length:**

Bytescale URLs have a maximum total length of 1000 bytes (excluding the hostname and protocol).

To provide a longer parameter list to a Bytescale [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md), you must use [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) (POST) instead of [ProcessFile](https://www.bytescale.com/docs/file-api/ProcessFile.md) (GET). This allows you to specify parameters via the [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) HTTP request body (via the `extendedParams` field).

The `extendedParams` field supports up to 400KB of transformation parameter data.

This type must be one of the following types:

---

<a id="TransformationParamsGroup"></a>

## TransformationParamsGroup

A single group of transformation parameters provided to a Bytescale [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md).

See [`TransformationParams`](https://www.bytescale.com/docs/types/TransformationParams.md) for more information.

*Type:* [`TransformationParamsGroup`](https://www.bytescale.com/docs/types/TransformationParamsGroup.md)

---

<a id="TransformationParamsGroup[]"></a>

## TransformationParamsGroup\[\]

<a id="TransformationParamsGroup[]-syntax"></a>

### Structure

```json
TransformationParamsGroup[]
```

---

<a id="usages"></a>

## Used by

- [ProcessFile](https://www.bytescale.com/docs/file-api/ProcessFile.md)
- [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md)
- [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) > [ProcessFileAndSaveRequest](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md)
- [ProcessFileAndSaveParams](https://www.bytescale.com/docs/types/ProcessFileAndSaveParams.md)
- [ProcessFileAndSaveParams](https://www.bytescale.com/docs/types/ProcessFileAndSaveParams.md) > [ProcessFileAndSaveRequest](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md)
- [ProcessFileParams](https://www.bytescale.com/docs/types/ProcessFileParams.md)
