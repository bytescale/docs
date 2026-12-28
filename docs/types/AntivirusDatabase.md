> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/AntivirusDatabase

# AntivirusDatabase

The virus definition database that was used in the virus scan operation.

<a id="syntax"></a>

## Structure

```json
{
  "databaseAge": String,
  "databaseLastChecked": Object,
  "databaseLastUpdated": Object
}
```

<a id="example"></a>

## Example

```json
{
  "databaseAge": "35 minutes",
  "databaseLastChecked": 1700175432418,
  "databaseLastUpdated": 1700124000000
}
```

<a id="properties"></a>

## Properties

<a id="databaseAge"></a>

### databaseAge Required

The duration of time between the virus database last being checked for updates, and the start time of the virus scan operation.

Calculated as: `result.scanStartTime - result.database.databaseLastChecked`

This field is intended to be a human-readable field for debugging purposes only and is not intended to be parsed. The format of this field may change in the future.

*Example:* `"35 minutes"`

*Type:* String

*Min Length:* 1

*Max Length:* 40

<a id="databaseLastChecked"></a>

### databaseLastChecked Required

The last time the virus database was checked for updates with the central virus database authority (in epoch milliseconds).

<a id="databaseLastUpdated"></a>

### databaseLastUpdated Required

The last time the virus database received new or updated virus definitions from the central virus database authority (in epoch milliseconds).

<a id="usages"></a>

## Used by

- [AntivirusReport](https://www.bytescale.com/docs/types/AntivirusReport.md)
