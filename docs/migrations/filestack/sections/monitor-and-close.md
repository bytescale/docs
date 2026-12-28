> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="monitor-and-close"></a>

## Step 6: Monitor, then close your Filestack account

Bytescale counts every request that still falls back to Filestack, and the Migrate page charts them. When none has fallen back for 7 days, remove the fallback. Verify that Filestack is no longer receiving traffic in the Filestack dashboard. Then close your Filestack account.

Step 6 of the Migrate page, once no request has fallen back to Filestack for 7 days.

Filestack cannot list your files, so the chart is also how you find a handle your app never saved: the Migrate page copies each one it lists.
