> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FolderSettings

# FolderSettings

The folder's settings, including its description, public download permissions, and storage layer.

Any credentials originally saved in the folder's settings — such as AWS credentials for custom S3 buckets — are omitted by this type.

## Structure

```json
{
  "description": String,
  "publicPermissions": PublicPermissions[],
  "storageLayer": StorageLayerSummary
}
```

## Example

```json
{
  "description": "This is an example folder description.",
  "publicPermissions": [
    {
      "permissions": {
        "file": {
          "downloadFile": [
            "*"
          ]
        }
      },
      "scope": "Children"
    }
  ],
  "storageLayer": {
    "type": "InternalStorageV2"
  }
}
```

## Properties

### description Optional

Folder description.

*Example:* `"This is an example folder description."`

*Type:* String

*Min Length:* 1

*Max Length:* 100

### publicPermissions Optional

Permissions applied to anonymous users who attempt to download files from a folder.

Each folder can declare these permissions via its [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md) object.

*Type:* [`PublicPermissions`](https://www.bytescale.com/docs/types/PublicPermissions.md)\[\]

### storageLayer Optional

Storage layer summary information, describing an existing folder's storage layer.

This data type does not contain credentials.

*Type:* [`StorageLayerSummary`](https://www.bytescale.com/docs/types/StorageLayerSummary.md)

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md)
