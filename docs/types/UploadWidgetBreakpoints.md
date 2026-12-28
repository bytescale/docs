> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetBreakpoints

# UploadWidgetBreakpoints

Breakpoint options for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

<a id="syntax"></a>

## Structure

```json
{
  "fullScreenHeight": Number,
  "fullScreenWidth": Number
}
```

<a id="example"></a>

## Example

```json
{
  "fullScreenHeight": 420,
  "fullScreenWidth": 750
}
```

<a id="properties"></a>

## Properties

<a id="fullScreenHeight"></a>

### fullScreenHeight Optional

Full-screen mode activates when the screen is at or below this height.

*Default:* `420`

*Type:* Number

<a id="fullScreenWidth"></a>

### fullScreenWidth Optional

Full-screen mode activates when the screen is at or below this width.

*Default:* `750`

*Type:* Number

<a id="usages"></a>

## Used by

- [UploadWidgetConfig](https://www.bytescale.com/docs/types/UploadWidgetConfig.md) > [UploadWidgetStyles](https://www.bytescale.com/docs/types/UploadWidgetStyles.md)
