> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFolderRequest

# CopyFolderRequest

Request body for [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md).

<a id="syntax"></a>

## Structure

```json
{
  "copyFiles": Boolean,
  "copyOverriddenStorage": Boolean,
  "copyVirtualFolders": Boolean,
  "destination": String,
  "metadata": CopyFileMetadata,
  "onConflict": String,
  "recursive": Boolean,
  "source": String,
  "tags": CopyFileTags
}
```

<a id="example"></a>

## Example

```json
{
  "destination": "/destination/folder",
  "source": "/source/folder",
  "recursive": true
}
```

<a id="properties"></a>

## Properties

<a id="copyFiles"></a>

### copyFiles Optional

If `true` then copies files.

*Default:* `true`

*Type:* Boolean

<a id="copyOverriddenStorage"></a>

### copyOverriddenStorage Optional

If `false` then if a file's parent folder has overridden storage settings, the file won't be copied.

If you don't use folders with custom storage settings (like [AWS S3](https://www.bytescale.com/docs/storage/sources/aws-s3.md) buckets), you don't need to worry about this setting.

Conditional: [`copyVirtualFolders`](https://www.bytescale.com/docs/types/CopyFolderRequest.md#copyVirtualFolders) and [`copyOverriddenStorage`](https://www.bytescale.com/docs/types/CopyFolderRequest.md#copyOverriddenStorage) cannot both be `true`.

*Default:* `false`

*Type:* Boolean

<a id="copyVirtualFolders"></a>

### copyVirtualFolders Optional

If `true` then copies virtual folders at the current path and below (virtual folders are folders created using the [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) operation).

If `false` then virtual folders will not be copied, meaning no folder settings will be copied to the destination, but the files of any virtual folders will still be copied if [`copyFiles`](https://www.bytescale.com/docs/types/CopyFolderRequest.md#copyFiles) is set to `true`.

Conditional: [`copyVirtualFolders`](https://www.bytescale.com/docs/types/CopyFolderRequest.md#copyVirtualFolders) and [`copyOverriddenStorage`](https://www.bytescale.com/docs/types/CopyFolderRequest.md#copyOverriddenStorage) cannot both be `true`.

*Default:* `true`

*Type:* Boolean

<a id="destination"></a>

### destination Required

Destination folder for the copy operation.

The [`source`](https://www.bytescale.com/docs/types/CopyFolderRequest.md#source) folder will be copied to this location (rather than under it).

*Example:* `"/destination/folder"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="metadata"></a>

### metadata Optional

Arbitrary JSON to store against the copied file(s) as metadata.

*Type:* [`CopyFileMetadata`](https://www.bytescale.com/docs/types/CopyFileMetadata.md)

<a id="onConflict"></a>

### onConflict Optional

What to do when a file already exists at the destination.

`Skip` leaves the existing file untouched, so the copy can run again without replacing files already copied, or

newer files uploaded since.

*Default:* `Overwrite`

*Type:* String

*Allowed Values:* `"Overwrite"`, `"Skip"`

<a id="recursive"></a>

### recursive Optional

If `true` then copies files and folders that are descendants of the [`source`](https://www.bytescale.com/docs/types/CopyFolderRequest.md#source) folder.

If `false` then only copies files that are direct children of the [`source`](https://www.bytescale.com/docs/types/CopyFolderRequest.md#source) folder, and does not copy descendant folders (children or otherwise).

*Default:* `true`

*Type:* Boolean

<a id="source"></a>

### source Required

Source folder for the copy operation.

*Example:* `"/source/folder"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="tags"></a>

### tags Optional

File tags to store against the copied file(s).

*Type:* [`CopyFileTags`](https://www.bytescale.com/docs/types/CopyFileTags.md)

<a id="usages"></a>

## Used by

- [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md)
- [CopyFolderBatch](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md) > [CopyFolderBatchRequest](https://www.bytescale.com/docs/types/CopyFolderBatchRequest.md)
- [CopyFolderBatchParams](https://www.bytescale.com/docs/types/CopyFolderBatchParams.md) > [CopyFolderBatchRequest](https://www.bytescale.com/docs/types/CopyFolderBatchRequest.md)
- [CopyFolderParams](https://www.bytescale.com/docs/types/CopyFolderParams.md)
