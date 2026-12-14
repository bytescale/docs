> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ListPermanentCacheParams

# ListPermanentCacheParams

Parameter object passed to the [ListPermanentCache](https://www.bytescale.com/docs/cache-api/ListPermanentCache.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "accountId": String,
  "listPermanentCacheRequest": ListPermanentCacheRequest
}
```

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "listPermanentCacheRequest": {
    "nextPageToken": "string",
    "pageSize": 2,
    "pattern": "/raw/example.jpg"
  }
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

### listPermanentCacheRequest Required

*Type:* [`ListPermanentCacheRequest`](https://www.bytescale.com/docs/types/ListPermanentCacheRequest.md)
