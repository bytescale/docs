> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ListPermanentCacheResponse

# ListPermanentCacheResponse

## Structure

```json
{
  "items": PermanentCacheFile[],
  "nextPageToken": String
}
```

## Properties

### items Required

*Type:* [`PermanentCacheFile`](https://www.bytescale.com/docs/types/PermanentCacheFile.md)\[\]

### nextPageToken Optional

Present when more files match. Send this token with the same pattern to fetch the next page.

*Type:* String

## Used by

- [ListPermanentCache](https://www.bytescale.com/docs/cache-api/ListPermanentCache.md)
