> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Page Extraction API

The Page Extraction API allows you to specify which page(s) from a PDF, GIF, or TIFF to extract.

For PDF and TIFF inputs, if no `page` parameter is specified, then the first page will be extracted.

For animated GIF inputs, if no `page` parameter is specified and `f=webp` or `f=gif` are specified, then the output will also be animated. If the `f` parameter does not support animation (e.g. `f=jpg`) then the first page will be extracted.

### Page page

#### `page=<int>`

The page to extract from the multi-page input file (PDF, GIF, TIFF).

Number is zero-based.

### Page Count page-count

#### `page-count=<int>`

The number of pages to extract from the multi-page input file (PDF, GIF, TIFF).

You may specify `-1` to extract all pages.
