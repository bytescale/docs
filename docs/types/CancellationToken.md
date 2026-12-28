> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CancellationToken

# CancellationToken

Cancellation token used in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md) to make certain operations (e.g. file uploads) cancellable by the calling code.

<a id="syntax"></a>

## Structure

```json
{
  "isCancelled": Boolean
}
```

<a id="example"></a>

## Example

```json
{
  "isCancelled": false
}
```

<a id="properties"></a>

## Properties

<a id="isCancelled"></a>

### isCancelled Required

If set to true, instructs the SDK to cancel the associated operation.

*Example:* `false`

*Type:* Boolean

<a id="usages"></a>

## Used by

- [UploadManagerParams](https://www.bytescale.com/docs/types/UploadManagerParams.md)
