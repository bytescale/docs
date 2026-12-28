> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/storage/sources/aws-s3

# AWS S3 Support

Upload, transform, optimize, and serve files from any AWS S3 bucket with Bytescale.

<a id="benefits"></a>

## Benefits

Own and manage the AWS S3 bucket your files are stored in.

No storage charge for files stored in AWS S3 buckets. \*

> \*
>
> You’ll still be charged the full price of your Bytescale Plan, which includes built-in storage and an upload request quota. Storage in your bucket can grow without limit and won’t incur extra charges from Bytescale. Uploads to external buckets using the Bytescale API count toward your upload request quota. Data transferred from Bytescale to external buckets counts as egress traffic. Business Plans may use different bandwidth rates for egress to external storage vs. CDN delivery—please [contact sales](https://www.bytescale.com/contact-sales) for details.

<a id="limitations"></a>

## Limitations

Please note the following when using AWS S3:

- Storage usage for AWS S3 is not reported in the Bytescale Dashboard.
- Transformations from AWS S3 can take longer when Bytescale needs to fetch the source file.

  - **Image transformations can be much faster with built-in storage.** Bytescale fetches source images more quickly from [its built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md). The difference is greatest when the external origin is far from Bytescale's image processing region.\*
  - Video and audio transformations **incur at least 1 second of extra latency** per 75MB of input file size when using AWS S3 (subject to latency between the external data store and Bytescale's infrastructure).\*

> \*
>
> This extra latency applies when Bytescale needs to generate a transformation. A [cached result](https://www.bytescale.com/docs/cdn/permanent-cache.md) can be served without fetching the source file again.

<a id="get-started"></a>

## Instructions

To use your own AWS S3 bucket as read/write storage for your Bytescale account:

1. Create an S3 bucket in AWS (if you haven't already).
2. Create an AWS access key + secret access key pair.

   > This key pair must have read/write/list access to the S3 bucket.
3. Create a folder in the [Bytescale Dashboard](https://www.bytescale.com/dashboard).
4. Edit the folder's settings.
5. Click on "Storage Settings".
6. Change "Storage Type" to "AWS S3".
7. Follow the instructions on the form that appears.
8. Click on "Save Changes".

For reference, the "Storage Settings" section of the "Folder Settings" page is shown below:

![Configuring an AWS S3 bucket](https://assets.bytescale.com/website/55e7c45ab3ee7811cc715e928708c9d6.webp)

<a id="next-steps"></a>

## Next steps

These pages may also be helpful:

[File Uploading Read the docs](https://www.bytescale.com/docs.md)

[Image API Read the docs](https://www.bytescale.com/docs/image-processing-api.md)

[Video API Read the docs](https://www.bytescale.com/docs/video-processing-api.md)

[Audio API Read the docs](https://www.bytescale.com/docs/audio-processing-api.md)
