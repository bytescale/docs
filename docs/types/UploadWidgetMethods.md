> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetMethods

# UploadWidgetMethods

This object is passed to the `onInit` callback in the [`UploadWidgetConfig`](https://www.bytescale.com/docs/types/UploadWidgetConfig.md).

It contains methods that allow you to change the state of the widget after it has opened.

<a id="syntax"></a>

## Structure

```json
{
  "close": Function,
  "reset": Function,
  "updateConfig": Function
}
```

<a id="properties"></a>

## Properties

<a id="close"></a>

### close Required

Closes the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md), removing all of its elements from the DOM.

An empty array of files will be returned from the `open` method (and from the `onComplete` callback if using a UI framework like [React](https://www.bytescale.com/docs/upload-widget/react.md)).

*Type:* Function

<a id="reset"></a>

### reset Required

Resets the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md) to its initial state.

*Type:* Function

<a id="updateConfig"></a>

### updateConfig Required

Callback taking a single parameter: an object of type [`UploadWidgetConfig`](https://www.bytescale.com/docs/types/UploadWidgetConfig.md).

Calling this function allows you to update the configuration of the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md) at runtime.

*Type:* Function
