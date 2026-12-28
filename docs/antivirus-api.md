> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/antivirus-api

# Antivirus API

Antivirus REST API to scan files and detect viruses, trojans, and other malware in both uploaded and external files.

```
https://upcdn.io/W142hJk/antivirus/launch.jpg
```

<a id="upload"></a>

### 1 Upload your file

Firstly, your file must be uploaded **or** accessible to Bytescale:

Use the [Bytescale Dashboard](https://www.bytescale.com/dashboard) to upload a file manually.

Use the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md), [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md) or [Bytescale API](https://www.bytescale.com/docs/upload-api/BasicUpload.md) to upload a file programmatically.

Use our [external storage options](https://www.bytescale.com/docs/storage/sources.md) to process external files.

<a id="url-syntax"></a>

### 2 Build your file URL

To build a URL to scan a file for viruses:

**2a**

Get the raw URL for your file:

`https://upcdn.io/W142hJk/raw/launch.jpg`

**2b**

Replace "raw" with "antivirus":

`https://upcdn.io/W142hJk/antivirus/launch.jpg`

<a id="get-the-result"></a>

### 3 Get the antivirus report

The Antivirus API initially returns a status of "Pending":

```
https://upcdn.io/W142hJk/antivirus/launch.jpg
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/AntivirusJob/01HGB4G3R466T9EBDVK015JMXS",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01HGB4G3R466T9EBDVK015JMXS",
  "jobType": "AntivirusJob",
  "accountId": "W142hJk",
  "created": 1700179632246,
  "lastUpdated": 1700179633360,
  "status": "Pending",
  "summary": {}
}
```

After a few seconds, the status progresses to "Succeeded" and your antivirus report will appear in the `summary.result` field.

Example #1: Healthy file

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/AntivirusJob/01HGB4G3R466T9EBDVK015JMXS",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01HGB4G3R466T9EBDVK015JMXS",
  "jobType": "AntivirusJob",
  "accountId": "W142hJk",
  "created": 1700179632246,
  "lastUpdated": 1700179633360,
  "status": "Succeeded",
  "summary": {
    "result": {
      "files": [
        {
          "filePath": "/launch.jpg",
          "fileHashSha1": "a2ffa2f45721a6fc050696c169146cf87b227f70",
          "viruses": [],
          "status": "Healthy"
        }
      ],
      "database": {
        "databaseAge": "10 minutes",
        "databaseLastChecked": 1700179032353,
        "databaseLastUpdated": 1700124000000
      },
      "scanStartTime": 1700179632353,
      "scanEndTime": 1700179633348
    }
  }
}
```

> See [`AntivirusReport`](https://www.bytescale.com/docs/types/AntivirusReport.md) for more details.

Example #2: Infected file

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/AntivirusJob/01HGB4G3R466T9EBDVK015JMXS",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01HGB4G3R466T9EBDVK015JMXS",
  "jobType": "AntivirusJob",
  "accountId": "W142hJk",
  "created": 1700179632246,
  "lastUpdated": 1700179633360,
  "status": "Succeeded",
  "summary": {
    "result": {
      "files": [
        {
          "filePath": "/launch.jpg",
          "fileHashSha1": "a2ffa2f45721a6fc050696c169146cf87b227f70",
          "viruses": [
            "Win.Ransomware.Example-7013612-0"
          ],
          "status": "Infected"
        }
      ],
      "database": {
        "databaseAge": "10 minutes",
        "databaseLastChecked": 1700179032353,
        "databaseLastUpdated": 1700124000000
      },
      "scanStartTime": 1700179632353,
      "scanEndTime": 1700179633348
    }
  }
}
```

> See [`AntivirusReport`](https://www.bytescale.com/docs/types/AntivirusReport.md) for more details.

Example #3: Skipped file

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/AntivirusJob/01HGB4G3R466T9EBDVK015JMXS",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01HGB4G3R466T9EBDVK015JMXS",
  "jobType": "AntivirusJob",
  "accountId": "W142hJk",
  "created": 1700179632246,
  "lastUpdated": 1700179633360,
  "status": "Succeeded",
  "summary": {
    "result": {
      "files": [
        {
          "filePath": "/launch.jpg",
          "viruses": [],
          "skippedReason": "FileTooLarge",
          "status": "Skipped"
        }
      ],
      "database": {
        "databaseAge": "10 minutes",
        "databaseLastChecked": 1700179032353,
        "databaseLastUpdated": 1700124000000
      },
      "scanStartTime": 1700179632353,
      "scanEndTime": 1700179633348
    }
  }
}
```

> See [`AntivirusReport`](https://www.bytescale.com/docs/types/AntivirusReport.md) for more details.

Files may be skipped for the following reasons:

- `FileTooLarge`: File size exceeds the 2GB limit for virus scans.
- `ContentTooLarge`: Uncompressed content exceeds the 4GB limit for virus scans. (This applies to any file format that uses compression.)
- `Timeout`: Scan duration exceeds the 240-second limit.
- `ArchiveFileCountTooHigh`: File is an archive (e.g. ZIP) that contains over 10,000 files.
- `ArchiveRecursionTooHigh`: File is an archive (e.g. ZIP) that contains other archives (e.g. other ZIPs) over 10 levels deep.
- `Other`: File was skipped due to other internal limits. (For more information on this status code, please contact support.)

> **Security recommendation:** You should always enforce a file size limit on your uploads (\< 2GB). After your files have finished uploading, you should check each file's status using the Antivirus API. When `status != "Healthy"` you should discard the file. You can optionally [delete the file](https://www.bytescale.com/docs/file-api/DeleteFile.md) and inform the user.
