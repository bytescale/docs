> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ListFolderParams

# ListFolderParams

Parameter object passed to the [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "cursor": String,
  "dryRun": Boolean,
  "folderPath": String,
  "includeFiles": Boolean,
  "includeOverriddenStorage": Boolean,
  "includePhysicalFolders": Boolean,
  "includeVirtualFolders": Boolean,
  "limit": Integer,
  "recursive": Boolean
}
```

<a id="example"></a>

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "cursor": "aGVsbG8=",
  "dryRun": true,
  "folderPath": "/uploads",
  "includeFiles": true,
  "includeOverriddenStorage": true,
  "includePhysicalFolders": true,
  "includeVirtualFolders": true,
  "limit": 50,
  "recursive": true
}
```

<a id="properties"></a>

## Properties

<a id="accountId"></a>

### accountId Required

Your account ID.

This is visible on the settings page:

[Bytescale Dashboard](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

<a id="cursor"></a>

### cursor Optional

Pagination cursor. This is used to fetch subsequent pages of results from large folders.

To fetch the next page of results, you must set this to the value of the [`cursor`](https://www.bytescale.com/docs/types/ListFolderParams.md#cursor) field from the previous [`ListFolderResponse`](https://www.bytescale.com/docs/types/ListFolderResponse.md).

Pagination is complete when [`ListFolderResponse`](https://www.bytescale.com/docs/types/ListFolderResponse.md) contains `isPaginationComplete=true`.

*Example:* `"aGVsbG8="`

*Type:* String

<a id="dryRun"></a>

### dryRun Optional

This parameter allows you to simulate a [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) or [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md) operation without performing the operation.

When set to `true` this operation will return the same set of items that would be operated on by the [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) and [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md) operations, assuming you provide the same [`folderPath`](https://www.bytescale.com/docs/types/ListFolderParams.md#folderPath) and filter parameters to this operation as you do to the [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) and [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md) operations.

*Default:* `false`

*Type:* Boolean

<a id="folderPath"></a>

### folderPath Required

Absolute path to a folder. Begins with a `/`. Should not end with a `/`.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="includeFiles"></a>

### includeFiles Optional

If `true` then files will be included in the result.

*Default:* `true`

*Type:* Boolean

<a id="includeOverriddenStorage"></a>

### includeOverriddenStorage Optional

If `false` then if a file's parent folder has overridden storage settings, the file won't be included in the result.

If you don't use folders with custom storage settings (like [AWS S3](https://www.bytescale.com/docs/storage/sources/aws-s3.md) buckets), you don't need to worry about this setting.

*Default:* `true`

*Type:* Boolean

<a id="includePhysicalFolders"></a>

### includePhysicalFolders Optional

If `true` then folders automatically created by file upload operations will be included.

This field is automatically set to `false` when `recursive=true`.

*Default:* `true`

*Type:* Boolean

<a id="includeVirtualFolders"></a>

### includeVirtualFolders Optional

If `true` then folders explicitly created using [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) will be included.

*Default:* `true`

*Type:* Boolean

<a id="limit"></a>

### limit Optional

The maximum number of items to return.

The response might contain fewer items but will never contain more.

This limit is applied on the unfiltered result, which means the response may contain fewer items than the limit even when there are more items to return if you are filtering the result (via the `include*` flags).

*Example:* `50`

*Type:* Integer

*Minimum:* `1`

*Maximum:* `1000`

<a id="recursive"></a>

### recursive Optional

If `true` then iterates sub-folders recursively.

*Default:* `false`

*Type:* Boolean
