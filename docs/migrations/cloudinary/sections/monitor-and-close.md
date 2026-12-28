> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="monitor-and-close"></a>

## Step 6: Monitor, then close your Cloudinary account

Bytescale counts every request that still falls back to Cloudinary, and the Migrate page charts them. When none has fallen back for 7 days, remove the fallback. Verify that Cloudinary is no longer receiving traffic in the Cloudinary dashboard. Then close your Cloudinary account.

Step 6 of the Migrate page, once no request has fallen back to Cloudinary for 7 days.
