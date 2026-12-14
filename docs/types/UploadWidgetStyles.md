> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetStyles

# UploadWidgetStyles

Styling options for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

## Structure

```json
{
  "breakpoints": UploadWidgetBreakpoints,
  "colors": UploadWidgetColors,
  "fontFamilies": UploadWidgetFontFamily,
  "fontSizes": UploadWidgetFontSize
}
```

## Example

```json
{
  "breakpoints": {
    "fullScreenHeight": 420,
    "fullScreenWidth": 750
  },
  "colors": {
    "active": "#528fff",
    "error": "#d23f4d",
    "primary": "#377dff",
    "shade100": "#333",
    "shade200": "#7a7a7a",
    "shade300": "#999",
    "shade400": "#a5a6a8",
    "shade500": "#d3d3d3",
    "shade600": "#dddddd",
    "shade700": "#f0f0f0",
    "shade800": "#f8f8f8",
    "shade900": "#fff"
  },
  "fontFamilies": {
    "base": "-apple-system, blinkmacsystemfont, Segoe UI, helvetica, arial, sans-serif"
  },
  "fontSizes": {
    "base": 16
  }
}
```

## Properties

### breakpoints Optional

Breakpoint options for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

*Type:* [`UploadWidgetBreakpoints`](https://www.bytescale.com/docs/types/UploadWidgetBreakpoints.md)

### colors Optional

Colors to use for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

*Type:* [`UploadWidgetColors`](https://www.bytescale.com/docs/types/UploadWidgetColors.md)

### fontFamilies Optional

Font family for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

*Type:* [`UploadWidgetFontFamily`](https://www.bytescale.com/docs/types/UploadWidgetFontFamily.md)

### fontSizes Optional

Font size options for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

*Type:* [`UploadWidgetFontSize`](https://www.bytescale.com/docs/types/UploadWidgetFontSize.md)

## Used by

- [UploadWidgetConfig](https://www.bytescale.com/docs/types/UploadWidgetConfig.md)
