> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetColors

# UploadWidgetColors

Colors to use for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

## Structure

```json
{
  "active": String,
  "error": String,
  "primary": String,
  "shade100": String,
  "shade200": String,
  "shade300": String,
  "shade400": String,
  "shade500": String,
  "shade600": String,
  "shade700": String,
  "shade800": String,
  "shade900": String
}
```

## Example

```json
{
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
}
```

## Properties

### active Optional

Color for primary buttons and links (hover state).

*Default:* `"#528fff"`

*Type:* String

### error Optional

Color for error messages.

*Default:* `"#d23f4d"`

*Type:* String

### primary Optional

Color for primary buttons and links.

*Default:* `"#377dff"`

*Type:* String

### shade100 Optional

Color for standard text.

*Default:* `"#333"`

*Type:* String

### shade200 Optional

Color for secondary button text.

*Default:* `"#7a7a7a"`

*Type:* String

### shade300 Optional

Color for secondary button text (hover state).

*Default:* `"#999"`

*Type:* String

### shade400 Optional

Color for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md)'s welcome text.

*Default:* `"#a5a6a8"`

*Type:* String

### shade500 Optional

Color for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md)'s close button (only visible in `"modal"` mode).

*Default:* `"#d3d3d3"`

*Type:* String

### shade600 Optional

Color for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md)'s border.

*Default:* `"#dddddd"`

*Type:* String

### shade700 Optional

Color for progress indicator backgrounds.

*Default:* `"#f0f0f0"`

*Type:* String

### shade800 Optional

Color for uploaded file backgrounds.

*Default:* `"#f8f8f8"`

*Type:* String

### shade900 Optional

Color for various UI components (draggable crop buttons, etc.).

*Default:* `"#fff"`

*Type:* String

## Used by

- [UploadWidgetConfig](https://www.bytescale.com/docs/types/UploadWidgetConfig.md) > [UploadWidgetStyles](https://www.bytescale.com/docs/types/UploadWidgetStyles.md)
