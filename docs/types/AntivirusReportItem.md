> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/AntivirusReportItem

# AntivirusReportItem

Element from the `files` array of the [`AntivirusReport`](https://www.bytescale.com/docs/types/AntivirusReport.md).

<a id="syntax"></a>

## Structure

```json
{
  "fileHashSha1": String,
  "filePath": String,
  "skippedReason": String,
  "status": String,
  "viruses": String[]
}
```

<a id="example"></a>

## Example

```json
{
  "filePath": "/uploads/image.jpg",
  "fileHashSha1": "e25a994746f94939bf27305cab4b9db6c9392e74",
  "viruses": [
    "Win.Ransomware.Example-7013612-0"
  ],
  "status": "Infected"
}
```

<a id="properties"></a>

## Properties

<a id="fileHashSha1"></a>

### fileHashSha1 Optional

The scanned file's SHA1 hash.

This field is not present for files that were skipped due to being too large. (These files will have a [`status`](https://www.bytescale.com/docs/types/AntivirusReportItem.md#status) of `"Skipped"`.)

*Example:* `"e25a994746f94939bf27305cab4b9db6c9392e74"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="filePath"></a>

### filePath Required

The scanned file's path.

*Example:* `"/uploads/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="skippedReason"></a>

### skippedReason Optional

The reason the file was skipped. This field is only present for files with statuses of `"Skipped"`:

- `"Timeout"`: file took longer to scan than the [Antivirus API](https://www.bytescale.com/docs/antivirus-api.md)'s timeout limit (240 seconds).

- `"FileTooLarge"`: file is larger than the [Antivirus API](https://www.bytescale.com/docs/antivirus-api.md)'s file size limit (2GB).

- `"ContentTooLarge"`: uncompressed content is larger than the [Antivirus API](https://www.bytescale.com/docs/antivirus-api.md)'s scan size limit (4GB).

- `"ArchiveFileCountTooHigh"`: file is an archive that contains more files than the [Antivirus API](https://www.bytescale.com/docs/antivirus-api.md)'s limits (10000).

- `"ArchiveRecursionTooHigh"`: file is an archive that contains other archives, recursively, deeper than the [Antivirus API](https://www.bytescale.com/docs/antivirus-api.md)'s limits (10).

- `"Other"`: file was skipped due to other internal limits (you may contact support for more information if you receive this error).

*Example:* `"TooLarge"`

*Type:* String

*Allowed Values:* `"ArchiveFileCountTooHigh"`, `"ArchiveRecursionTooHigh"`, `"ContentTooLarge"`, `"FileTooLarge"`, `"Other"`, `"Timeout"`

<a id="status"></a>

### status Required

The virus scan summary for this file:

- `"Healthy"`: file was successfully scanned and **no viruses** were detected.

- `"Infected"`: file was successfully scanned and **at least one virus** was detected.

- `"Skipped"`: file was skipped; the [`skippedReason`](https://www.bytescale.com/docs/types/AntivirusReportItem.md#skippedReason) field will contain the reason for the file being skipped.

*Example:* `"Infected"`

*Type:* String

*Allowed Values:* `"Healthy"`, `"Infected"`, `"Skipped"`

<a id="viruses"></a>

### viruses Required

The viruses that were detected in this file (if any).

*Example:* `["Win.Ransomware.Example-7013612-0"]`

*Type:* String\[\]

<a id="usages"></a>

## Used by

- [AntivirusReport](https://www.bytescale.com/docs/types/AntivirusReport.md)
