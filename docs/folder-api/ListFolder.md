> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/folder-api/ListFolder

# ListFolder

Lists the folder's contents.

The result may be paginated: subsequent pages can be requested by passing the `cursor` from the response into the next request.

Pagination is complete when the response includes `isPaginationComplete=true`.

```
GET /v2/accounts/{accountId}/folders/list
```

**cURL request example:**

```bash
curl "https://api.bytescale.com/v2/accounts/{accountId}/folders/list?folderPath=/uploads" \
     -H "Authorization: Bearer YOUR_API_KEY"
```

**JavaScript request example:**

```javascript
async function listFolder(params) {  
  const baseUrl  = "https://api.bytescale.com";
  const path     = `/v2/accounts/${params.accountId}/folders/list`;
  const entries  = obj => Object.entries(obj).filter(([,val]) => (val ?? null) !== null);
  const query    = entries(params.querystring ?? {})
                     .flatMap(([k,v]) => Array.isArray(v) ? v.map(v2 => [k,v2]) : [[k,v]])
                     .map(kv => kv.join("=")).join("&");
  const response = await fetch(`${baseUrl}${path}${query.length > 0 ? "?" : ""}${query}`, {
    method: "GET",
    headers: Object.fromEntries(entries({
      "Authorization": `Bearer ${params.apiKey}`,
    }))
  });
  const result = await response.json();
  if (Math.floor(response.status / 100) !== 2)
    throw new Error(`Bytescale API Error: ${JSON.stringify(result)}`);
  return result;
}

listFolder({
  accountId: "YOUR_ACCOUNT_ID",
  apiKey: "YOUR_API_KEY",
  querystring: {
    folderPath: "/uploads",
//  - Optional -
//  cursor: "aGVsbG8=",
//  dryRun: true,
//  includeFiles: true,
//  includeOverriddenStorage: true,
//  includePhysicalFolders: true,
//  includeVirtualFolders: true,
//  limit: 50,
//  recursive: true
  }
}).then(
  response => console.log(`Success: ${JSON.stringify(response)}`),
  error => console.error(error)
);
```

Response (200)

```json
{
  "cursor": "/uploads/file.jpg",
  "folder": {
    "folderPath": "/uploads",
    "settings": {
      "description": "This is an example folder description.",
      "fallbackChange": {
        "fallback": "/uploads",
        "previousFallback": "/uploads"
      },
      "fallbackUsage": {
        "dailyReadCounts": [
          {
            "readCount": 2
          }
        ],
        "fallback": "/uploads",
        "readCount": 2,
        "recentFiles": [
          {
            "filePath": "/uploads/file.jpg",
            "readCount": 2
          }
        ]
      },
      "migration": {
        "copy": {
          "error": "string",
          "fileCount": 2,
          "filesNotCopied": 2,
          "id": "string",
          "jobIds": [
            "01ARZ3NDEKTSV4RRFFQ69G5FAV"
          ],
          "jobType": "CopyFileBatchJob",
          "notCopied": [
            {
              "reason": "SourceNotFound",
              "source": "string"
            }
          ],
          "processedFiles": 2,
          "receivedFiles": 2,
          "startedBy": "BC8048E8-A6F4-40CD-BFA2-1081049AA1AB",
          "state": "Failed"
        },
        "linksSwitched": {
          "confirmedBy": "BC8048E8-A6F4-40CD-BFA2-1081049AA1AB"
        },
        "movedTo": "/uploads",
        "run": {
          "id": "string",
          "sourceFolderPath": "/uploads",
          "sourceStorageType": "string"
        },
        "uploadsMoved": {
          "confirmedBy": "BC8048E8-A6F4-40CD-BFA2-1081049AA1AB"
        },
        "urlsChecked": {
          "confirmedBy": "BC8048E8-A6F4-40CD-BFA2-1081049AA1AB"
        }
      },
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
    },
    "type": "Folder",
    "virtual": true
  },
  "isPaginationComplete": true,
  "items": [
    {
      "filePath": "/uploads/image.jpg",
      "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/image.jpg",
      "size": 43182,
      "type": "File"
    }
  ]
}
```

<a id="response-body"></a>

## Response Body

[See full details](https://www.bytescale.com/docs/types/ListFolderResponse.md)

<a id="path-params"></a>

## URL Parameters Path

<a id="accountId"></a>

### accountId Required

Your account ID.

This is visible on the settings page:

[Bytescale Dashboard](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

<a id="querystring-params"></a>

## URL Parameters Querystring

<a id="cursor"></a>

### cursor Optional

Pagination cursor. This is used to fetch subsequent pages of results from large folders.

To fetch the next page of results, you must set this to the value of the [`cursor`](https://www.bytescale.com/docs/folder-api/ListFolder.md#cursor) field from the previous [`ListFolderResponse`](https://www.bytescale.com/docs/types/ListFolderResponse.md).

Pagination is complete when [`ListFolderResponse`](https://www.bytescale.com/docs/types/ListFolderResponse.md) contains `isPaginationComplete=true`.

*Example:* `"aGVsbG8="`

*Type:* String

<a id="dryRun"></a>

### dryRun Optional

This parameter allows you to simulate a [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) or [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md) operation without performing the operation.

When set to `true` this operation will return the same set of items that would be operated on by the [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) and [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md) operations, assuming you provide the same [`folderPath`](https://www.bytescale.com/docs/folder-api/ListFolder.md#folderPath) and filter parameters to this operation as you do to the [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) and [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md) operations.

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

<a id="request-headers"></a>

## Request Headers

<a id="Authorization"></a>

### Authorization Required

Add **one** of these `Authorization` header values to your request:

- Option 1: prefix `"Bearer "` to your API key. The result is your `Authorization` header value.

- Option 2: use `HTTP basic authorization` with `apikey` as your username and your API key as your password.

For advanced options, please see:

[Authentication](https://www.bytescale.com/docs/auth.md)

*Type:* String
