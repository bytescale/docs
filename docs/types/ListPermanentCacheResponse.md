> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ListPermanentCacheResponse

# ListPermanentCacheResponse

<a id="syntax"></a>

## Structure

```json
{
  "items": PermanentCacheFile[],
  "nextPageToken": String
}
```

<a id="properties"></a>

## Properties

<a id="items"></a>

### items Required

*Type:* [`PermanentCacheFile`](https://www.bytescale.com/docs/types/PermanentCacheFile.md)\[\]

<a id="nextPageToken"></a>

### nextPageToken Optional

Present when more files match. Send this token with the same pattern to fetch the next page.

*Type:* String

<a id="usages"></a>

## Used by

- [ListPermanentCache](https://www.bytescale.com/docs/cache-api/ListPermanentCache.md)
