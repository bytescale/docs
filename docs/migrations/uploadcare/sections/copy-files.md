> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="copy-files"></a>

## Step 4: Copy your files to Bytescale

Copy your files into Bytescale before you switch your app over, so that each page loads from Bytescale's storage as soon as you switch it. The copy only reads from Uploadcare: nothing in your Uploadcare account is moved, changed or deleted, and every Uploadcare URL keeps working.

Start it from the Migrate page once new uploads go to Bytescale. Bytescale copies every file in the background, then checks that each one arrived. You can switch your app over while it runs.

<a id="copy-with-the-api"></a>

### Copy with the API instead

To start the copy from a script, send the [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) operation of the Bytescale API, from the Uploadcare folder to the folder your app uses. It is the request the Migrate page sends:

```bash
curl "https://api.bytescale.com/v2/accounts/<account_id>/folders/copy" \
  -H "Authorization: Bearer <api_key>" \
  -H "Content-Type: application/json" \
  -d '{"source":"/uploadcare","destination":"/assets","recursive":true,"copyFiles":true,"copyOverriddenStorage":true,"copyVirtualFolders":false,"onConflict":"Skip"}'
```

`onConflict: "Skip"` leaves each file already in `/assets` as it is, such as a file your app has uploaded since, so you can run the copy again at any time.

The copy runs in the background: follow it with [GetJob](https://www.bytescale.com/docs/job-api/GetJob.md). When the copy has finished, Bytescale lists your Uploadcare files again and checks that each one is in `/assets`. If any file was not copied, the job fails and its summary reports how many files were checked and how many were missing. A job that succeeds has copied every file.

The other settings copy every file under `/uploadcare`, in every subfolder. Bytescale refuses a copy from `/uploadcare` that could leave files out.
