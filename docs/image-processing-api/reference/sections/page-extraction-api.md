> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="page-extraction-api"></a>

## Page Extraction API

Select pages from a PDF or TIFF, or frames from an animated GIF.

Without page extraction parameters, PDFs use the first page. TIFFs and animated GIFs use all pages or frames for GIF and WebP output, and the first page or frame for static output.

<a id="page"></a>

### page

`page=<int>`

The page to extract from the multi-page input file (PDF, GIF, TIFF), for example to turn one page of a PDF into an image.

Number is zero-based.

Default: `0`

<a id="page-count"></a>

### page-count

`page-count=<int>`

The number of pages to extract from the multi-page input file (PDF, GIF, TIFF).

Counts above the number of pages available from the starting page are capped automatically. Use `-1` to extract all available pages.

Default: `1`

<a id="density"></a>

### densityRasterization Density (DPI)

`density=<int>`

Sets the rendering resolution in dots per inch (DPI) for an SVG or PDF. The selected pages must fit within 20 million rendered pixels in total.
