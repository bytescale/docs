> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/GetFolderDetailsParams

# GetFolderDetailsParams

Parameter object passed to the [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "accountId": String,
  "folderPath": String
}
```

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "folderPath": "/uploads"
}
```

## Properties

### accountId Required

Your account ID.

This is visible on the settings page:

[https://www.bytescale.com/dashboard/settings](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

### folderPath Required

Absolute path to a folder. Begins with a `/`. Should not end with a `/`.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512
