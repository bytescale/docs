> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/apis

<a id="bytescale-api"></a>

# Bytescale API

Bytescale offers a series of REST APIs for file uploading, file management, and file processing.

Bytescale maintains [client SDKs](https://www.bytescale.com/docs/sdks.md) and an [OpenAPI Spec](https://api.bytescale.com/docs/openapi-spec-v3.json) for [generating custom client code](https://github.com/swagger-api/swagger-codegen#getting-started).

<a id="upload-api"></a>

## Upload API

The following API endpoints provide file upload functionality:

[post BasicUpload Upload a file with a single HTTP request.](https://www.bytescale.com/docs/upload-api/BasicUpload.md)

[post FormDataUpload Upload multiple files with a single HTTP request, using multipart form data.](https://www.bytescale.com/docs/upload-api/FormDataUpload.md)

[post UploadFromUrl Upload from a URL with a single HTTP request.](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md)

[post BeginMultipartUpload Begins a new multipart file upload process.](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md)

[put CompleteUploadPart Marks an upload part as uploaded.](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md)

[get GetUploadPart Gets a remaining upload part for a multipart file upload.](https://www.bytescale.com/docs/upload-api/GetUploadPart.md)

[get ListUploadParts Lists the remaining upload parts for a multipart file upload.](https://www.bytescale.com/docs/upload-api/ListUploadParts.md)

<a id="file-api"></a>

## File API

The following API endpoints provide file management functionality:

[get DownloadFile Downloads a file in its original/unprocessed state.](https://www.bytescale.com/docs/file-api/DownloadFile.md)

[get ProcessFile Processes a file and returns the result.](https://www.bytescale.com/docs/file-api/ProcessFile.md)

[post ProcessFileAndSave Processes a file and saves the result.](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md)

[get GetFileDetails Gets the full details (e.g. metadata, tags, etc.) for a file.](https://www.bytescale.com/docs/file-api/GetFileDetails.md)

[post CopyFile Copies a file synchronously.](https://www.bytescale.com/docs/file-api/CopyFile.md)

[post CopyFileBatch Copies multiple files asynchronously.](https://www.bytescale.com/docs/file-api/CopyFileBatch.md)

[delete DeleteFile Deletes a file synchronously.](https://www.bytescale.com/docs/file-api/DeleteFile.md)

[delete DeleteFileBatch Deletes multiple files asynchronously.](https://www.bytescale.com/docs/file-api/DeleteFileBatch.md)

<a id="folder-api"></a>

## Folder API

The following API endpoints provide folder management functionality:

[put PutFolder Creates or updates the folder specified by the folderPath.](https://www.bytescale.com/docs/folder-api/PutFolder.md)

[get GetFolderDetails Gets the full details (e.g. permission, storage layer, etc.) for a folder.](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md)

[get ListFolder Lists the folder's contents.](https://www.bytescale.com/docs/folder-api/ListFolder.md)

[post CopyFolder Copies a folder asynchronously.](https://www.bytescale.com/docs/folder-api/CopyFolder.md)

[post CopyFolderBatch Copies multiple folders asynchronously.](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md)

[delete DeleteFolder Deletes a folder asynchronously.](https://www.bytescale.com/docs/folder-api/DeleteFolder.md)

[delete DeleteFolderBatch Deletes multiple folders asynchronously.](https://www.bytescale.com/docs/folder-api/DeleteFolderBatch.md)

<a id="job-api"></a>

## Job API

The following API endpoints support the monitoring and canceling of jobs (e.g. batch file deletion jobs):

[get GetJob Gets information on a background job.](https://www.bytescale.com/docs/job-api/GetJob.md)

[get ListRecentJobs Lists the most recently created jobs for each specified job type. Returns up to 100 cache reset jobs and up to 10 jobs of each other type.](https://www.bytescale.com/docs/job-api/ListRecentJobs.md)

[delete CancelJob Cancels an in-progress background job.](https://www.bytescale.com/docs/job-api/CancelJob.md)

<a id="cache-api"></a>

## Cache API

The following API endpoints allow you to manage the Bytescale CDN cache:

[post ListPermanentCache Lists files stored in the permanent cache.](https://www.bytescale.com/docs/cache-api/ListPermanentCache.md)

[post ResetCache Resets the Bytescale CDN cache for a specific path, path prefix, or for your entire account.](https://www.bytescale.com/docs/cache-api/ResetCache.md)
