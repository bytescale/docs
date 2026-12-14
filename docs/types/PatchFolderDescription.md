> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PatchFolderDescription

# PatchFolderDescription

Specifies the folder description to use when creating or updating a folder.

This type must be one of the following types:

---

## Object

This data type specifies the field must be updated.

### Structure

```json
{
  "set": Boolean,
  "value": String
}
```

### Example

```json
{
  "set": true,
  "value": "This is an example folder description."
}
```

### Properties

#### set Required

This field is always `true`. Indicates the property **will** be updated as part of the request, and the property's new value will be `value`.

*Type:* Boolean

*Value:* `true`

#### value Optional

The value to set into the field.

*Example:* `"This is an example folder description."`

*Type:* String

*Min Length:* 1

*Max Length:* 100

---

## UnspecifiedFieldValue

This data type specifies no update is to be performed.

*Type:* [`UnspecifiedFieldValue`](https://www.bytescale.com/docs/types/UnspecifiedFieldValue.md)

---

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md)
