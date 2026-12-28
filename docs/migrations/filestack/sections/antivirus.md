> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="antivirus"></a>

## Antivirus

Filestack's virus detection is not a URL task. It runs inside a Workflow, which you start with a `run_workflow` URL or at upload, and whose result you read with a `workflow_status` URL or a webhook.

Bytescale's Antivirus API is a URL: take the file's `/raw/` URL and replace `raw` with `antivirus`. It has no parameters, and nothing needs to be set up first.

For every parameter and its accepted values, see the [Antivirus API](https://www.bytescale.com/docs/antivirus-api.md).

<a id="antivirus-scanning"></a>

### Scanning a file

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `run_workflow=id:<workflow id>` | `/antivirus/` | Starts the scan and returns JSON for the job, with a `status` of `Pending`. |
| `workflow_status=job_id:<job id>` | `/antivirus/` | Request the same URL again. After a few seconds its `status` becomes `Succeeded` and the report appears under `summary.result`. |
| `infected`<br>`infections_list` | `summary.result.files[].status`<br>`summary.result.files[].viruses` | Filestack reports `infected` as true or false, with the names of what it found. Bytescale reports each file's `status` as `Healthy`, `Infected` or `Skipped`, with the names in `viruses`. |

Example

Scan a file for viruses

Filestack `https://cdn.filestackcontent.com/security=p:POLICY,s:SIGNATURE/run_workflow=id:WORKFLOW_ID/pdn7PhZdT02GoYZCVYeF`

Bytescale `https://upcdn.io/W142hJk/antivirus/launch.jpg`
