> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/upload-api

# Upload API

Simple file upload REST API for uploading files to [supported storage backends](https://www.bytescale.com/docs/storage/sources.md) or to Bytescale's built-in storage:

[post BasicUpload Upload a file with a single HTTP request.](https://www.bytescale.com/docs/upload-api/BasicUpload.md)

[post FormDataUpload Upload multiple files with a single HTTP request, using multipart form data.](https://www.bytescale.com/docs/upload-api/FormDataUpload.md)

[post UploadFromUrl Upload from a URL with a single HTTP request.](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md)

[post BeginMultipartUpload Begins a new multipart file upload process.](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md)

[put CompleteUploadPart Marks an upload part as uploaded.](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md)

[get GetUploadPart Gets a remaining upload part for a multipart file upload.](https://www.bytescale.com/docs/upload-api/GetUploadPart.md)

[get ListUploadParts Lists the remaining upload parts for a multipart file upload.](https://www.bytescale.com/docs/upload-api/ListUploadParts.md)
