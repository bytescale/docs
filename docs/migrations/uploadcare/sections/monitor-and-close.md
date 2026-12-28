> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="monitor-and-close"></a>

## Step 6: Monitor, then close your Uploadcare account

Bytescale counts every request that still falls back to Uploadcare, and the Migrate page charts them. When none has fallen back for 7 days, remove the fallback. Verify that Uploadcare is no longer receiving traffic in the Uploadcare dashboard. Then close your Uploadcare account.

Step 6 of the Migrate page, once no request has fallen back to Uploadcare for 7 days.

Uploadcare's secret keys cannot be limited to reading, so revoke the one you added for Bytescale when you close your account.
