> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PermanentCacheFile

# PermanentCacheFile

## Structure

```json
{
  "id": String,
  "lastModified": Number,
  "path": String,
  "size": Number
}
```

## Properties

### id Required

Stable identifier for this cache entry, including when multiple entries share a path.

*Type:* String

### lastModified Required

Last modification time as milliseconds since the Unix epoch.

*Type:* Number

### path Required

Account-relative cache path with its delivery method. Query values are hidden.

*Type:* String

### size Required

Size in bytes.

*Type:* Number

## Used by

- [ListPermanentCache](https://www.bytescale.com/docs/cache-api/ListPermanentCache.md) > [ListPermanentCacheResponse](https://www.bytescale.com/docs/types/ListPermanentCacheResponse.md)
