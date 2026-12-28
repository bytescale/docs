> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadManagerProgressEvent

# UploadManagerProgressEvent

This object is the 1st parameter passed to the `onProgress` callback in the [Bytescale JavaScript SDK](https://www.bytescale.com/docs/sdks/javascript.md): `UploadManager.upload({ ..., onProgress})`.

<a id="syntax"></a>

## Structure

```json
{
  "bytesSent": Integer,
  "bytesTotal": Integer,
  "progress": Integer
}
```

<a id="example"></a>

## Example

```json
{
  "bytesSent": 735,
  "bytesTotal": 4096,
  "progress": 18
}
```

<a id="properties"></a>

## Properties

<a id="bytesSent"></a>

### bytesSent Required

Total number of bytes of the file that have been uploaded.

Note: this value is smoothed using an exponential moving average (EMA).

*Example:* `735`

*Type:* Integer

*Minimum:* `0`

<a id="bytesTotal"></a>

### bytesTotal Required

Total size of the file being uploaded.

*Example:* `4096`

*Type:* Integer

*Minimum:* `0`

<a id="progress"></a>

### progress Required

Progress percentage from `0..100`.

*Example:* `18`

*Type:* Integer

*Minimum:* `0`

*Maximum:* `100`
