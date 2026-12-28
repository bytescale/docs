> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="unsupported-transformations"></a>

## Differences from Cloudinary

The reference above gives a Bytescale equivalent for 191 Cloudinary parameters and values. This section covers the rest: the transformations that work differently on Bytescale, and the ones it has no equivalent for.

You do not need to read it all. Put your URLs through the [translator](https://www.bytescale.com/docs/migrations/cloudinary/sections/translate-a-url.md): it marks every part that is not an exact match, and says what differs.

<a id="workarounds"></a>

### Transformations with a workaround

Bytescale currently has no matching parameter for these, but you can get the same or a similar result another way.

<a id="workarounds-images"></a>

#### Images

| Cloudinary | Closest in Bytescale | What to do, and what differs |
| --- | --- | --- |
| `w_auto`<br>`dpr_auto` | `w=<int>` | Reads the width or pixel density from the browser's Client Hints headers.<br><br>Bytescale does not read Client Hints. Use the HTML `srcset` and `sizes` attributes with a set of fixed `w` values, and the browser chooses the right URL. |
| `c_lfill` | `w=<int>&h=<int>&fit=crop&crop=center` | Fills both dimensions and crops, without enlarging a smaller image.<br><br>`fit=crop` with `crop=center` gives the same result for images larger than the target size. It enlarges smaller ones, where Cloudinary would return them smaller than requested. |
| `c_mpad`<br>`c_fill_pad`<br>`c_auto_pad` | `w=<int>&h=<int>&fit=max&pad-ratio=<ratio>` | Pads only a smaller image, or crops first and pads only when the crop would cut off too much of the subject.<br><br>`fit=max` with `pad-ratio` always fits the image and pads it to the aspect ratio of the target size. To pad to an exact size instead, add pixels to each side with `extend-top`, `extend-right`, `extend-bottom` and `extend-left`, worked out from the size of the image. Often the padding is not needed: CSS `object-fit: contain` centers a smaller image inside its box. |
| `c_crop,g_south_east,x_<px>,y_<px>` | `crop-x=<int>&crop-y=<int>&crop-w=<int>&crop-h=<int>` | Cuts out a rectangle offset by X and Y pixels from a named position other than the top-left corner.<br><br>Bytescale's pixel offsets count from the top-left corner, so work them out from the size of the image: for `g_south_east`, `crop-x` is the image width minus the crop width minus `x`. Without X and Y, a named position translates directly: see Cropping. |
| `c_thumb`<br>`c_auto`<br>`g_face`<br>`g_faces`<br>`g_auto:<object>` | `w=<int>&h=<int>&fit=crop&crop=smart` | Crops around detected faces or objects.<br><br>Bytescale currently has no face or object detection. `crop=smart` keeps the area with the most detail, color and skin tone, which often keeps faces in the frame, but it cannot choose a particular face or object. |
| `r_max,bo_<width>px_solid_<color>` | `radius=50pc` | Adds a border that curves around the rounded corners.<br><br>Bytescale's border has straight edges, so the corners would cut through it. Round the image with `radius`, and draw the border in your page with CSS `border` and `border-radius`. |
| `e_mask` | `image=<path>&blend=dest-in` | Uses a layer as an opacity mask.<br><br>`blend=dest-in` keeps the base image only where the layer is opaque. It reads the layer's transparency, so a mask stored as a black and white image has to be saved as an image with transparency first. |
| `e_contrast:<level>` | `contrast=<int>` | Adjusts the contrast of an image.<br><br>For Cloudinary's default sigmoidal curve, start with half the Cloudinary level for Bytescale's linear `contrast` and compare the results. For Cloudinary's CSS-style `type_linear` mode, subtract 100 from the Cloudinary level. For example, `e_contrast:level_150;type_linear` becomes `contrast=50`. |
| `e_sepia` | `tint=%23704214` | Gives the image a sepia tone.<br><br>`tint` recolors the image with one color and keeps its light and dark areas. A brown such as `#704214` gives a sepia tone. It has no strength setting. |
| `e_colorize:<level>,co_<color>` | `rect=<color>,<width>,<height>,<x>,<y>` | Blends the image with one color, at a chosen strength.<br><br>Cover the image with a translucent rectangle. The last two digits of the color are its strength, from `00` to `ff`: `e_colorize:50,co_rgb:ff0000` becomes `rect=ff000080,100pc,100pc,0,0`. It also colors transparent areas, which Cloudinary leaves transparent. |
| `e_tint:<amount>:<color>` | `tint=<color>` | Tints the image with one or more colors, at a chosen strength.<br><br>`tint` recolors the whole image with one color at full strength, keeping its light and dark areas. It cannot blend several colors or apply a partial amount. |
| `e_unsharp_mask:<strength>` | `sharpen=<int>` | Sharpens the image with an unsharp mask.<br><br>Use `sharpen`, from 1 to 100, and adjust it by eye. |
| `t_<name>`<br>`bl_<name>` |  | Applies a named transformation that is stored in your Cloudinary account.<br><br>Look up what each named transformation stands for and map its parameters with this guide. Then write them into the URL, or save them as a transformation preset in the Bytescale Dashboard and put the preset's name in the URL in place of `image`. |
| `$<name>_<value>`<br>`if_<condition>` |  | Variables, arithmetic and conditions inside the URL.<br><br>Do the calculation or the test in your own code, and build the Bytescale URL from the result. |
| `d_<public_id>` |  | Returns a placeholder image when the requested image does not exist.<br><br>Bytescale returns an error for a missing file. Show the placeholder from your page instead, for example with an `onerror` handler on the image. |

<a id="workarounds-video"></a>

#### Video

| Cloudinary | Closest in Bytescale | What to do, and what differs |
| --- | --- | --- |
| `c_pad`<br>`c_lpad`<br>`b_blurred` | `w=<int>&h=<int>&fit=max` | Keeps the aspect ratio and fills the rest of the frame with a color or a blurred copy of the video.<br><br>Bytescale does not add bars to a video. `fit=max` returns the video at its own aspect ratio, as large as fits inside the width and height. Video players add the bars themselves when the video is narrower or shorter than the player. |
| `.mpd` | `f=hls-h264` | Streams with MPEG-DASH.<br><br>Bytescale streams with HLS. Players that support DASH generally support HLS as well. |
| `.mov`<br>`.mkv`<br>`.ogv`<br>`vc_theora` | `f=mp4-h264`<br>`f=webm-vp9` | Transcodes to MOV, Matroska or Ogg.<br><br>Bytescale writes MP4 and WebM. MP4 with H.264 plays wherever MOV does, and WebM is the open format to use in place of Ogg. |
| `so_<n>p`<br>`eo_<n>p`<br>`du_<n>p` | `ts=<seconds>&te=<seconds>` | Trims by a percentage of the video's length.<br><br>Bytescale takes seconds. Request the video with `f=meta` to get its length, and work the times out from that. |
| `eo_-<seconds>` | `te=<seconds>` | Sets the end of the clip by counting back from the end of the video.<br><br>Subtract from the video's length yourself. `f=meta` returns it. |

<a id="workarounds-audio"></a>

#### Audio

| Cloudinary | Closest in Bytescale | What to do, and what differs |
| --- | --- | --- |
| `.m4a` | `f=aac` | Returns AAC audio in an M4A container.<br><br>`f=aac` returns the same AAC audio in a `.aac` file, which the same players accept. |

<a id="workarounds-archives"></a>

#### File archives

| Cloudinary | Closest in Bytescale | What to do, and what differs |
| --- | --- | --- |
| `tags=<tag>`<br>`prefixes=<folder>` | `file=<path>` | Archives every file with a tag, or every file in a folder.<br><br>Bytescale archives the files you name. List the folder with the Bytescale API, then add each file with a `file` parameter. |
| `mode=create` | `m=archive` | Stores the archive as a file in your account instead of returning it.<br><br>Send the same `/archive/` parameters to the `ProcessFileAndSave` operation of the Bytescale API, which saves the result as a file. |

<a id="no-equivalent"></a>

### Transformations with no equivalent

Bytescale cannot reproduce these. If your app depends on one, apply it before uploading the file, or keep serving those files from Cloudinary.

<a id="no-equivalent-images"></a>

#### Images

| Cloudinary | What it does |
| --- | --- |
| `e_background_removal`<br>`e_gen_remove`<br>`e_gen_replace`<br>`e_gen_recolor`<br>`e_gen_background_replace`<br>`e_gen_restore`<br>`b_gen_fill`<br>`e_extract` | Generative AI effects: background removal, object removal and replacement, recoloring, restoring and extending images. |
| `e_upscale`<br>`e_enhance`<br>`e_auto_enhance`<br>`e_improve`<br>`e_auto_brightness`<br>`e_auto_color`<br>`e_auto_contrast`<br>`e_viesus_correct` | AI upscaling and automatic enhancement of color, contrast and brightness. |
| `e_vibrance`<br>`e_fill_light` | Vibrance and fill light adjustments. |
| `e_replace_color`<br>`e_theme`<br>`e_ordered_dither`<br>`l_lut:<public_id>` | Color replacement, lookup tables, theme recoloring and dithering. |
| `e_art:<filter>`<br>`e_cartoonify`<br>`e_oil_paint`<br>`e_vectorize` | Artistic filters, cartoon and oil paint effects and vectorizing. |
| `e_blur_faces`<br>`e_blur_region`<br>`e_pixelate_faces`<br>`e_pixelate_region`<br>`e_redeye`<br>`e_adv_redeye` | Blurring or pixelating faces or a region of the image, and red-eye removal. |
| `e_shadow`<br>`e_dropshadow`<br>`e_outline`<br>`e_gradient_fade` | Shadows, outlines and gradient fades. |
| `e_distort`<br>`e_shear`<br>`e_displace`<br>`e_morphology`<br>`g_liquid` | Perspective, arc and shear distortion, displacement maps, morphology and content-aware rescaling. |
| `e_make_transparent`<br>`e_bgremoval`<br>`e_opacity_threshold` | Makes a background color transparent or changes which alpha values survive. |
| `z_<zoom>`<br>`g_custom`<br>`g_region_!<name>!`<br>`g_ocr_text`<br>`c_imagga_crop`<br>`c_imagga_scale` | Zoom, crops around stored coordinates, named regions or detected text, and the Imagga add-on's crops. |
| `b_auto` | Chooses a padding color or gradient from the colors of the image. |
| `a_auto_right`<br>`a_auto_left` | Rotates only when the orientation of the image and the crop differ. |
| `fl_lossy`<br>`fl_any_format` | Lossy GIFs, and the flag that steers automatic format and quality. |
| `.jxl`<br>`.bmp`<br>`.ico`<br>`.pdf`<br>`.svg`<br>`.psd` | Output in JPEG XL, BMP, ICO, PDF, SVG or PSD. |
| `fl_keep_iptc`<br>`fl_keep_attribution`<br>`fl_c2pa` | Keeps the image's metadata or copyright fields, or adds a provenance manifest. Bytescale always removes metadata. |
| `pg_name:<layer>`<br>`pg_embedded:<index>`<br>`fl_clip` | Several pages at once, Photoshop layers and smart objects, and clipping paths. |
| `l_fetch:<base64_url>`<br>`u_fetch:<base64_url>` | Layers fetched from a URL. A Bytescale layer is a file in your account. |
| `fl_region_relative`<br>`fl_no_overflow`<br>`fl_text_disallow_overflow`<br>`fl_text_no_trim`<br>`e_anti_removal` | Layers sized to a detected face or region, the overflow and trimming flags for layers, and watermarks made harder to remove. |
| `l_text:Arial_40_stroke:<text>`<br>`b_<color>,l_text` | Outlined text and a background color behind text. |
| `vs_<rate>`<br>`fl_apng`<br>`e_fade` | Frame sampling and fading of animated images, and animated PNG output. |
| `e_zoompan` | Turns a still image into a zooming, panning video. |
| `e_camera`<br>`e_light`<br>`e_swap_image`<br>`fl_draco` | Rendering 3D models to images. |
| `e_simulate_colorblind`<br>`e_assist_colorblind` | Simulating color blindness, and adjusting images for color-blind viewers. |
| `fn_<type>:<source>` | Custom functions that run inside Cloudinary's pipeline. |

<a id="no-equivalent-video"></a>

#### Video

| Cloudinary | What it does |
| --- | --- |
| `l_<public_id>`<br>`l_text`<br>`l_video:<public_id>`<br>`l_subtitles:<public_id>` | Image, text and video overlays on a video, and subtitles drawn onto it. On Bytescale, `append` joins videos end to end, but nothing is drawn over the picture. |
| `l_audio:<public_id>`<br>`e_volume:<level>`<br>`fl_mono`<br>`ac_<codec>` | Mixing in another audio track, changing the volume, converting to mono and choosing the audio codec. Bytescale uses the usual audio codec for each format. |
| `a_<degrees>`<br>`c_crop`<br>`r_<px>`<br>`bo_<width>px_solid_<color>` | Rotating a video, cropping it to a rectangle, rounding its corners and adding a border. Bytescale crops video only as part of resizing, with `fit=crop`. |
| `e_accelerate`<br>`e_reverse`<br>`e_boomerang`<br>`e_fade`<br>`e_deshake`<br>`e_noise`<br>`e_blur`<br>`e_brightness`<br>`e_contrast`<br>`e_saturation`<br>`e_gamma`<br>`e_vignette` | Speed changes, reversing, fades, stabilizing, and visual effects and color adjustments on video. |
| `e_preview`<br>`e_progressbar`<br>`fl_splice:transition`<br>`e_transition` | AI-chosen preview clips, progress bars and transitions between joined videos. |
| `vc_av1`<br>`vc_prores`<br>`dr_high`<br>`cs_copy` | AV1 and ProRes output, HDR output and keeping the source color space. |
| `vc_h264:<profile>:<level>`<br>`fps_<min>-<max>`<br>`q_<level>:qmax_<n>` | The H.264 profile and level, a range of frame rates and the maximum quantizer for WebM. |
| `.gif`<br>`fl_animated`<br>`fl_awebp` | A video delivered as an animated GIF, WebP, PNG or AVIF. |
| `sp_auto:subtitles_<config>`<br>`fl_alternate`<br>`fl_hlsv3` | Subtitle tracks and alternate audio tracks in an HLS stream, and HLS version 3. |
| `fl_waveform` | An image of the audio's waveform. |

<a id="no-equivalent-audio"></a>

#### Audio

| Cloudinary | What it does |
| --- | --- |
| `e_volume:<level>`<br>`fl_mono` | Changing the volume and converting to mono. |
| `l_audio:<public_id>/fl_layer_apply` | Mixing two tracks so that they play together. `append` joins tracks end to end only. |
| `e_fade`<br>`e_accelerate`<br>`e_reverse`<br>`e_boomerang` | Fades, speed changes and playing in reverse. |
| `.ogg`<br>`.aiff`<br>`ac_vorbis`<br>`ac_opus` | Ogg and AIFF output, and the Vorbis and Opus codecs. Bytescale writes MP3, AAC, WAV and HLS. |
| `q_auto` | Automatic re-encoding of MP3 files to a smaller size. |

<a id="no-equivalent-archives"></a>

#### File archives

| Cloudinary | What it does |
| --- | --- |
| `transformations=<transformation>` | Archives transformed versions of the files. A Bytescale archive holds the original files. |
| `target_public_id=<name>` | Cloudinary assigns a public ID to a stored archive. On Bytescale, use `archive-name` for the download name. To save a new file to your account, use the Process File and Save API and give it the destination path. |
| `expires_at=<timestamp>`<br>`allow_missing=true` | An expiry time for the archive link, and skipping files that are missing. |
