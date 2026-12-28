> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/multipart-file-uploads

# Multipart File Uploads

Multipart file uploads increase network throughput by uploading multiple parts of your file in parallel.

<a id="benefits"></a>

## Benefits

The benefits of multipart file uploads are:

- Upload files up to 5 TiB, subject to your available capacity, upload rules, and storage provider limits.
- Parallel upload requests for a single file
- Only failed parts of the file need to be re-uploaded on network failure (not the entire file)

<a id="support"></a>

## Support

The [Bytescale API](https://www.bytescale.com/docs/apis.md) supports multipart file uploads, in addition to single part uploads:

- [BasicUpload](https://www.bytescale.com/docs/upload-api/BasicUpload.md) single part upload
- [FormDataUpload](https://www.bytescale.com/docs/upload-api/FormDataUpload.md) single part upload
- [UploadFromUrl](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md) single part upload
- [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md) multipart upload

<a id="manual-implementation"></a>

## Manual Implementation

The [Upload Widget](https://www.bytescale.com/docs/upload-widget.md) and [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md) have multipart file uploads built in.

To implement multipart file uploads manually, for example, to use a programming language that Bytescale doesn't provide an [SDK](https://www.bytescale.com/docs/sdks.md) for:

1. Calculate the file's size.
2. Call [begin multipart upload](https://www.bytescale.com/docs/multipart-file-uploads.md#BeginMultipartUpload), passing the file's name, size, and type.
3. Open the file for reading.
4. Read the correct section of the file. (This is the section specified by the `inclusiveStart` and `inclusiveEnd` fields from the HTTP response from step 2 or step 10.)
5. Make an HTTP `PUT` request, using the data from step 4 as the request body, and the `uploadUrl` from the HTTP response from step 2 (or step 10) as the URL.

   - Request **must** include the `Content-Length` header.
   - Request **must not** include the `Transfer-Encoding: Chunked` header.
6. Read the `etag` HTTP response header from step 5.
7. Call [complete upload part](https://www.bytescale.com/docs/multipart-file-uploads.md#CompleteUploadPart), passing the `etag`, `uploadId`, and `uploadPartIndex`.
8. If `uploadPartIndex = uploadParts.count - 1`, then exit (the upload is complete), else continue:
9. Call [get upload part](https://www.bytescale.com/docs/multipart-file-uploads.md#GetUploadPart), passing an incremented `uploadPartIndex`.
10. Repeat from step 4, using the new `uploadPartIndex`, `uploadUrl`, `inclusiveStart`, and `inclusiveEnd` returned by step 10.
