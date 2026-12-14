> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFolderRequest

# CopyFolderRequest

Request body for [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md).

## Structure

```json
{
  "copyFiles": Boolean,
  "copyOverriddenStorage": Boolean,
  "copyVirtualFolders": Boolean,
  "destination": String,
  "metadata": CopyFileMetadata,
  "recursive": Boolean,
  "source": String,
  "tags": CopyFileTags
}
```

## Example

```json
{
  "destination": "/destination/folder",
  "source": "/source/folder",
  "recursive": true
}
```

## Properties

### copyFiles Optional

If `true` then copies files.

*Default:* `true`

*Type:* Boolean

### copyOverriddenStorage Optional

If `false` then if a file's parent folder has overridden storage settings, the file won't be copied.

If you don't use folders with custom storage settings (like [AWS S3](https://www.bytescale.com/docs/storage/sources/aws-s3.md) buckets), you don't need to worry about this setting.

Conditional: [`copyVirtualFolders`](https://www.bytescale.com/docs/types/CopyFolderRequest#copyVirtualFolders) and [`copyOverriddenStorage`](https://www.bytescale.com/docs/types/CopyFolderRequest#copyOverriddenStorage) cannot both be `true`.

*Default:* `false`

*Type:* Boolean

### copyVirtualFolders Optional

If `true` then copies virtual folders at the current path and below (virtual folders are folders created using the [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) operation).

If `false` then virtual folders will not be copied, meaning no folder settings will be copied to the destination, but the files of any virtual folders will still be copied if [`copyFiles`](https://www.bytescale.com/docs/types/CopyFolderRequest#copyFiles) is set to `true`.

Conditional: [`copyVirtualFolders`](https://www.bytescale.com/docs/types/CopyFolderRequest#copyVirtualFolders) and [`copyOverriddenStorage`](https://www.bytescale.com/docs/types/CopyFolderRequest#copyOverriddenStorage) cannot both be `true`.

*Default:* `true`

*Type:* Boolean

### destination Required

Destination folder for the copy operation.

The [`source`](https://www.bytescale.com/docs/types/CopyFolderRequest#source) folder will be copied to this location (rather than under it).

*Example:* `"/destination/folder"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### metadata Optional

Arbitrary JSON to store against the copied file(s) as metadata.

*Type:* [`CopyFileMetadata`](https://www.bytescale.com/docs/types/CopyFileMetadata.md)

### recursive Optional

If `true` then copies files and folders that are descendants of the [`source`](https://www.bytescale.com/docs/types/CopyFolderRequest#source) folder.

If `false` then only copies files that are direct children of the [`source`](https://www.bytescale.com/docs/types/CopyFolderRequest#source) folder, and does not copy descendant folders (children or otherwise).

*Default:* `true`

*Type:* Boolean

### source Required

Source folder for the copy operation.

*Example:* `"/source/folder"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### tags Optional

File tags to store against the copied file(s).

*Type:* [`CopyFileTags`](https://www.bytescale.com/docs/types/CopyFileTags.md)

## Used by

- [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md)
- [CopyFolderBatch](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md) > [CopyFolderBatchRequest](https://www.bytescale.com/docs/types/CopyFolderBatchRequest.md)
- [CopyFolderBatchParams](https://www.bytescale.com/docs/types/CopyFolderBatchParams.md) > [CopyFolderBatchRequest](https://www.bytescale.com/docs/types/CopyFolderBatchRequest.md)
- [CopyFolderParams](https://www.bytescale.com/docs/types/CopyFolderParams.md)
