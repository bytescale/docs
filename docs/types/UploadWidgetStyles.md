> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetStyles

# UploadWidgetStyles

Styling options for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

<a id="syntax"></a>

## Structure

```json
{
  "breakpoints": UploadWidgetBreakpoints,
  "colors": UploadWidgetColors,
  "fontFamilies": UploadWidgetFontFamily,
  "fontSizes": UploadWidgetFontSize
}
```

<a id="example"></a>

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

<a id="properties"></a>

## Properties

<a id="breakpoints"></a>

### breakpoints Optional

Breakpoint options for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

*Type:* [`UploadWidgetBreakpoints`](https://www.bytescale.com/docs/types/UploadWidgetBreakpoints.md)

<a id="colors"></a>

### colors Optional

Colors to use for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

*Type:* [`UploadWidgetColors`](https://www.bytescale.com/docs/types/UploadWidgetColors.md)

<a id="fontFamilies"></a>

### fontFamilies Optional

Font family for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

*Type:* [`UploadWidgetFontFamily`](https://www.bytescale.com/docs/types/UploadWidgetFontFamily.md)

<a id="fontSizes"></a>

### fontSizes Optional

Font size options for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

*Type:* [`UploadWidgetFontSize`](https://www.bytescale.com/docs/types/UploadWidgetFontSize.md)

<a id="usages"></a>

## Used by

- [UploadWidgetConfig](https://www.bytescale.com/docs/types/UploadWidgetConfig.md)
