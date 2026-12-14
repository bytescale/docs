> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/uploading-with-curl

# Get Started

Bytescale simplifies file uploading, file processing, content optimization, and content delivery.

- [Upload Widget](https://www.bytescale.com/docs.md)
- [Upload with JS SDK](https://www.bytescale.com/docs/uploading-with-javascript.md)
- [Upload with cURL](https://www.bytescale.com/docs/uploading-with-curl.md)
- [Transform Uploaded Files](https://www.bytescale.com/docs/processing-files.md)
- [Transform External Files](https://www.bytescale.com/docs/processing-external-files.md)

To upload files with cURL:

**Option 1:** Use a `binary` request body:

```json
curl "https://api.bytescale.com/v2/accounts/{accountId}/uploads/binary" \
     -H "Authorization: Bearer YOUR_API_KEY" \
     -H "Content-Type: text/plain" `# change to match the file's MIME type` \
     -d "Example Data"             `# to upload a file: --data-binary @file.jpg`
```

**Option 2:** Use a `multipart/form-data` request body:

```json
curl "https://api.bytescale.com/v2/accounts/{accountId}/uploads/form_data" \
     -H "Authorization: Bearer YOUR_API_KEY" \
     -F file=@image.jpg # File must exist locally. Always include the '@'.
```

**Option 3:** Upload files from an existing URL:

```json
curl "https://api.bytescale.com/v2/accounts/{accountId}/uploads/url" \
     -H "Authorization: Bearer YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d @- << EOF
     {
       "url": "https://assets.bytescale.com/example.jpg"
     }
EOF
```

Learn more about uploading files:

[BasicUpload Read the docs](https://www.bytescale.com/docs/upload-api/BasicUpload.md)

[FormDataUpload Read the docs](https://www.bytescale.com/docs/upload-api/FormDataUpload.md)

[UploadFromUrl Read the docs](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md)

Learn more about downloading and processing files:

[Downloading Files Read the docs](https://www.bytescale.com/docs/file-api/DownloadFile.md)

[Image Processing API Read the docs](https://www.bytescale.com/docs/image-processing-api.md)

[Video Processing API Read the docs](https://www.bytescale.com/docs/video-processing-api.md)

[Audio Processing API Read the docs](https://www.bytescale.com/docs/audio-processing-api.md)
