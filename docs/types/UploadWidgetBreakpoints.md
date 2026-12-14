> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetBreakpoints

# UploadWidgetBreakpoints

Breakpoint options for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

## Structure

```json
{
  "fullScreenHeight": Number,
  "fullScreenWidth": Number
}
```

## Example

```json
{
  "fullScreenHeight": 420,
  "fullScreenWidth": 750
}
```

## Properties

### fullScreenHeight Optional

Full-screen mode activates when the screen is at or below this height.

*Default:* `420`

*Type:* Number

### fullScreenWidth Optional

Full-screen mode activates when the screen is at or below this width.

*Default:* `750`

*Type:* Number

## Used by

- [UploadWidgetConfig](https://www.bytescale.com/docs/types/UploadWidgetConfig.md) > [UploadWidgetStyles](https://www.bytescale.com/docs/types/UploadWidgetStyles.md)
