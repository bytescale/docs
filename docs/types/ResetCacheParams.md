> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ResetCacheParams

# ResetCacheParams

Parameter object passed to the [ResetCache](https://www.bytescale.com/docs/cache-api/ResetCache.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "resetCacheRequest": ResetCacheRequest
}
```

<a id="example"></a>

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

<a id="resetCacheRequest"></a>

### resetCacheRequest Required

Request body for [ResetCache](https://www.bytescale.com/docs/cache-api/ResetCache.md).

*Type:* [`ResetCacheRequest`](https://www.bytescale.com/docs/types/ResetCacheRequest.md)
