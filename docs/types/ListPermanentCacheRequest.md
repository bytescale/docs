> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ListPermanentCacheRequest

# ListPermanentCacheRequest

<a id="syntax"></a>

## Structure

```json
{
  "nextPageToken": String,
  "pageSize": Integer,
  "pattern": String
}
```

<a id="example"></a>

## Example

```json
{
  "nextPageToken": "string",
  "pageSize": 2,
  "pattern": "/raw/example.jpg"
}
```

<a id="properties"></a>

## Properties

<a id="nextPageToken"></a>

### nextPageToken Optional

Continuation token returned by a previous response for the same pattern.

*Type:* String

*Max Length:* 6000

<a id="pageSize"></a>

### pageSize Optional

Maximum number of files to return. Defaults to 1,000.

*Type:* Integer

*Minimum:* `1`

*Maximum:* `1000`

<a id="pattern"></a>

### pattern Required

Use the same URL-encoded pattern (including any query string) as [ResetCache](https://www.bytescale.com/docs/cache-api/ResetCache.md) to list the files a [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) reset would remove.

Use an exact path for one entry. Append `*` to a prefix to list all matches, or to `/` to list the entire account.

*Example:* `"/raw/example.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="usages"></a>

## Used by

- [ListPermanentCache](https://www.bytescale.com/docs/cache-api/ListPermanentCache.md)
- [ListPermanentCacheParams](https://www.bytescale.com/docs/types/ListPermanentCacheParams.md)
