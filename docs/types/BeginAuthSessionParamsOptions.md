> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BeginAuthSessionParamsOptions

# BeginAuthSessionParamsOptions

Optional parameters for the [`BeginAuthSessionParams`](https://www.bytescale.com/docs/types/BeginAuthSessionParams.md).

<a id="syntax"></a>

## Structure

```json
{
  "cdnUrl": String
}
```

<a id="example"></a>

## Example

```json
{
  "cdnUrl": "https://your-custom-cname"
}
```

<a id="properties"></a>

## Properties

<a id="cdnUrl"></a>

### cdnUrl Optional

The base URL for the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md). Only set this if you're using a custom CNAME.

*Example:* `"https://your-custom-cname"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="usages"></a>

## Used by

- [BeginAuthSessionParams](https://www.bytescale.com/docs/types/BeginAuthSessionParams.md)
