> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ResetCacheParams

# ResetCacheParams

Parameter object passed to the [ResetCache](https://www.bytescale.com/docs/cache-api/ResetCache.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

## Structure

```json
{
  "accountId": String,
  "resetCacheRequest": ResetCacheRequest
}
```

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "resetCacheRequest": {
    "pattern": "/raw/example.jpg",
    "resetEdgeCache": true,
    "resetPermanentCache": true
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

### resetCacheRequest Required

Request body for [ResetCache](https://www.bytescale.com/docs/cache-api/ResetCache.md).

*Type:* [`ResetCacheRequest`](https://www.bytescale.com/docs/types/ResetCacheRequest.md)
