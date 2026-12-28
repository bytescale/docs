> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="antivirus"></a>

## Antivirus

Uploadcare has no antivirus URL. It scans files with ClamAV when they are uploaded, and on request through its REST API: you POST the file's UUID to the `uc_clamav_virus_scan` add-on, then read the result from the file's `appdata`.

Bytescale's Antivirus API is a URL: take the file's `/raw/` URL and replace `raw` with `antivirus`. It has no parameters.

For every parameter and its accepted values, see the [Antivirus API](https://www.bytescale.com/docs/antivirus-api.md).

<a id="antivirus-scanning"></a>

### Scanning a file

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `addons/uc_clamav_virus_scan/execute/` | `/antivirus/` | Starts the scan and returns JSON for the job, with a `status` of `Pending`. |
| `addons/uc_clamav_virus_scan/execute/status/` | `/antivirus/` | Request the same URL again. After a few seconds its `status` becomes `Succeeded` and the report appears under `summary.result`. |
| `appdata.uc_clamav_virus_scan.data.infected`<br>`appdata.uc_clamav_virus_scan.data.infected_with` | `summary.result.files[].status`<br>`summary.result.files[].viruses` | Uploadcare reports `infected` as true or false, with the name of what it found. Bytescale reports each file's `status` as `Healthy`, `Infected` or `Skipped`, with the names in `viruses`. |

Example

Scan a file for viruses

Uploadcare `POST https://api.uploadcare.com/addons/uc_clamav_virus_scan/execute/`

Bytescale `https://upcdn.io/W142hJk/antivirus/launch.jpg`
