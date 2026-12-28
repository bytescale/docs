> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetColors

# UploadWidgetColors

Colors to use for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

<a id="syntax"></a>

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

<a id="example"></a>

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

<a id="properties"></a>

## Properties

<a id="active"></a>

### active Optional

Color for primary buttons and links (hover state).

*Default:* `"#528fff"`

*Type:* String

<a id="error"></a>

### error Optional

Color for error messages.

*Default:* `"#d23f4d"`

*Type:* String

<a id="primary"></a>

### primary Optional

Color for primary buttons and links.

*Default:* `"#377dff"`

*Type:* String

<a id="shade100"></a>

### shade100 Optional

Color for standard text.

*Default:* `"#333"`

*Type:* String

<a id="shade200"></a>

### shade200 Optional

Color for secondary button text.

*Default:* `"#7a7a7a"`

*Type:* String

<a id="shade300"></a>

### shade300 Optional

Color for secondary button text (hover state).

*Default:* `"#999"`

*Type:* String

<a id="shade400"></a>

### shade400 Optional

Color for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md)'s welcome text.

*Default:* `"#a5a6a8"`

*Type:* String

<a id="shade500"></a>

### shade500 Optional

Color for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md)'s close button (only visible in `"modal"` mode).

*Default:* `"#d3d3d3"`

*Type:* String

<a id="shade600"></a>

### shade600 Optional

Color for the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md)'s border.

*Default:* `"#dddddd"`

*Type:* String

<a id="shade700"></a>

### shade700 Optional

Color for progress indicator backgrounds.

*Default:* `"#f0f0f0"`

*Type:* String

<a id="shade800"></a>

### shade800 Optional

Color for uploaded file backgrounds.

*Default:* `"#f8f8f8"`

*Type:* String

<a id="shade900"></a>

### shade900 Optional

Color for various UI components (draggable crop buttons, etc.).

*Default:* `"#fff"`

*Type:* String

<a id="usages"></a>

## Used by

- [UploadWidgetConfig](https://www.bytescale.com/docs/types/UploadWidgetConfig.md) > [UploadWidgetStyles](https://www.bytescale.com/docs/types/UploadWidgetStyles.md)
