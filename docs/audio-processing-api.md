> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/audio-processing-api

# Audio Processing API

Convert, trim, level and stream any recording by changing its URL.

https://upcdn.io/W142hJk/audio/example.mp3?f=mp3

<a id="usage"></a>

## Usage

Upload your recording in the [dashboard](https://www.bytescale.com/signin), or connect the [storage](https://www.bytescale.com/docs/storage/sources.md) it’s in. Then change its URL:

1. Get the raw URL for your file  
   `https://upcdn.io/W142hJk/raw/example.mp3`
2. Replace “raw” with “audio”  
   `https://upcdn.io/W142hJk/audio/example.mp3`
3. Add parameters to control the output  
   `https://upcdn.io/W142hJk/audio/example.mp3?f=mp3`

Open that URL, and you get JSON with the progress. Once it’s done, the JSON has the finished file’s URL. Without any parameters, you get a page with a player instead, which is handy for a quick check.

<a id="guides"></a>

## Guides

- ### [Even out the volume](https://www.bytescale.com/docs/audio-processing-api/normalize.md)

  `?f=aac&n=true`
- ### [Convert to MP3](https://www.bytescale.com/docs/audio-processing-api/convert.md)

  `?f=mp3`
- ### [Convert to HLS](https://www.bytescale.com/docs/audio-processing-api/stream.md)

  `?f=hls-aac&br=64&br=128`
- ### [Cut a clip](https://www.bytescale.com/docs/audio-processing-api/trim.md)

  `?f=mp3&ts=95&te=130`
- ### [Add an outro](https://www.bytescale.com/docs/audio-processing-api/join.md)

  `?f=mp3&append=/outro.mp3`
- ### [Make it smaller](https://www.bytescale.com/docs/audio-processing-api/compress.md)

  `?f=aac&br=64`

[API reference Every audio parameter, on one page](https://www.bytescale.com/docs/audio-processing-api/reference.md)

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/audio.mp3`. That gives you the finished file:

```html
<audio
  controls
  src="https://upcdn.io/abc1234/audio/site/example.wav!f=mp3&a=/audio.mp3"
></audio>
```

The first request starts the conversion. Until it’s done, that URL returns a 404 with the progress, so open it once before you publish. The result is then kept, and every later visit plays it straight away.

```
{
  "status": "Running",
  "summary": { "progress": 27 }
}
```

<a id="examples"></a>

## Examples

<a id="embedding-audio"></a>

### Example #1: Embedding an audio file

Use a publicly accessible `f=aac` URL. Choose player options, then copy the HTML.

<a id="docs-audio-embed-transcoding"></a>

#### Transcoding

- [x] **Wait for transcoding**: Starts the player once the file is ready. Turn off for a plain tag if this output is already transcoded.

- [ ] **Show transcode progress**: Shows a status message with the percentage while it transcodes.

- [ ] **Smooth Transcode Progress**: **Results in more code:** the player estimates transcode progress so the percentage updates more smoothly.

<a id="docs-audio-embed-playback"></a>

#### Playback

- [x] **Show player controls**: Lets visitors play, pause, and seek with the browser's built-in controls.

- [ ] **Autoplay**: Most browsers block audio autoplay until the visitor interacts with the page.

- [ ] **Mute**: Starts playback with the sound off.

- [ ] **Loop**: Starts playback again from the beginning when it ends.

```html
<div>
<audio data-bytescale-player controls
  data-src="https://upcdn.io/W142hJk/audio/example.mp3?f=aac&amp;a=/audio.aac"></audio>

<script>
(async function () {
  const embed = document.currentScript.parentElement;
  const player = embed.querySelector("[data-bytescale-player]");
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  try {
    while (true) {
      const response = await fetch(player.dataset.src, {
        headers: { Range: "bytes=0-0" }
      });
      if (response.ok) {
        response.body?.cancel();
        break;
      }
      // While transcoding, the URL returns 404 with the job's status.
      if (response.status !== 404) throw new Error(`HTTP ${response.status}`);

      const { status, summary } = await response.json();
      // A successful job can still be waiting for the artifact URL to serve bytes.
      if (!["Created","Pending","Running","Rollback","Cancelling","Succeeded"].includes(status)) throw new Error(status);
      await wait(5000);
    }
    player.src = player.dataset.src;
  } catch (error) {
    console.error("Could not prepare the audio.", error);
  }
})();
</script>
</div>
```

<a id="creating-mp3-audio"></a>

### Example #3: Creating MP3 audio

To create an MP3 file:

**1**

[Upload an input file](https://www.bytescale.com/docs.md) (e.g. an audio or video file) or [create an external file source](https://www.bytescale.com/docs/storage/sources.md).

**2**

Replace `/raw/` with `/audio/` in the file's URL, and then append `?f=mp3` to the URL.

**3**

Navigate to the URL (i.e. request the URL using a simple `GET` request).

**4**

Wait for `status: "Succeeded"` in the JSON response (see [waiting for transcoding](https://www.bytescale.com/docs/audio-processing-api.md#waiting-for-transcoding)).

**5**

The result will contain a URL to the MP3 file:

```
https://upcdn.io/W142hJk/audio/example.mp3?f=mp3
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessAudioJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessAudioJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916669389,
  "status": "Succeeded",
  "summary": {
    "result": {
      "type": "Artifact",
      "artifact": "/audio.mp3",
      "artifactUrl": "https://upcdn.io/W142hJk/audio/example.mp3!f=mp3&a=/audio.mp3"
    }
  }
}
```

<a id="creating-aac-audio"></a>

### Example #4: Creating AAC audio

To create an AAC file:

**1**

[Upload an input file](https://www.bytescale.com/docs.md) (e.g. an audio or video file) or [create an external file source](https://www.bytescale.com/docs/storage/sources.md).

**2**

Replace `/raw/` with `/audio/` in the file's URL, and then append `?f=aac` to the URL.

**3**

Navigate to the URL (i.e. request the URL using a simple `GET` request).

**4**

Wait for `status: "Succeeded"` in the JSON response (see [waiting for transcoding](https://www.bytescale.com/docs/audio-processing-api.md#waiting-for-transcoding)).

**5**

The result will contain a URL to the AAC file:

```
https://upcdn.io/W142hJk/audio/example.mp3?f=aac
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessAudioJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessAudioJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916669389,
  "status": "Succeeded",
  "summary": {
    "result": {
      "type": "Artifact",
      "artifact": "/audio.aac",
      "artifactUrl": "https://upcdn.io/W142hJk/audio/example.mp3!f=aac&a=/audio.aac"
    }
  }
}
```

<a id="creating-wav-audio"></a>

### Example #2: Creating WAV audio

To create a WAV file:

**1**

[Upload an input file](https://www.bytescale.com/docs.md) (e.g. an audio or video file) or [create an external file source](https://www.bytescale.com/docs/storage/sources.md).

**2**

Replace `/raw/` with `/audio/` in the file's URL, and then append `?f=wav-riff` to the URL.

**3**

Navigate to the URL (i.e. request the URL using a simple `GET` request).

**4**

Wait for `status: "Succeeded"` in the JSON response (see [waiting for transcoding](https://www.bytescale.com/docs/audio-processing-api.md#waiting-for-transcoding)).

**5**

The result will contain a URL to the WAV file:

```
https://upcdn.io/W142hJk/audio/example.mp3?f=wav-riff
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessAudioJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessAudioJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916669389,
  "status": "Succeeded",
  "summary": {
    "result": {
      "type": "Artifact",
      "artifact": "/audio.wav",
      "artifactUrl": "https://upcdn.io/W142hJk/audio/example.mp3!f=wav-riff&a=/audio.wav"
    }
  }
}
```

<a id="creating-hls-audio"></a>

### Example #5: Creating HLS audio with multiple bitrates

To create an HTTP Live Streaming (HLS) file:

**1**

[Upload an input file](https://www.bytescale.com/docs.md) (e.g. an audio or video file) or [create an external file source](https://www.bytescale.com/docs/storage/sources.md).

**2**

Replace `/raw/` with `/audio/` in the file's URL, and then append `?f=hls-aac` to the URL.

**2a**

Add parameters from the [Audio Transcoding API](https://www.bytescale.com/docs/audio-processing-api/reference.md#audio-transcoding-api) or [Audio Compression API](https://www.bytescale.com/docs/audio-processing-api/reference.md#audio-compression-api)

**2b**

You can create adaptive bitrate (ABR) audio by specifying multiple groups of bitrate and/or sample rate parameters. The end-user's audio player will automatically switch to the most appropriate variant during playback. By default, a single 96 kbps variant is produced.

**2c**

You can specify up to 10 variants. Each variant's parameters must be adjacent on the querystring. For example: `br=80&sr=24&br=256&sr=48` specifies 2 variants, whereas `br=80&br=256&sr=24&sr=48` specifies 3 variants (which would most likely be a mistake). You can add `next=true` between groups of parameters to forcefully split them into separate variants.

**3**

Navigate to the URL (i.e. request the URL using a simple `GET` request).

**4**

Wait for `status: "Succeeded"` in the JSON response (see [waiting for transcoding](https://www.bytescale.com/docs/audio-processing-api.md#waiting-for-transcoding)).

**5**

The result will contain a URL to the HTTP Live Streaming (HLS) file:

```
https://upcdn.io/W142hJk/audio/example.mp3?f=hls-aac&br=80&br=256
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessAudioJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessAudioJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916669389,
  "status": "Succeeded",
  "summary": {
    "result": {
      "type": "Artifact",
      "artifact": "/audio.m3u8",
      "artifactUrl": "https://upcdn.io/W142hJk/audio/example.mp3!f=hls-aac&br=80&br=256&a=/audio.m3u8"
    }
  }
}
```

<a id="extracting-audio-metadata"></a>

### Example #6: Extracting audio metadata

The [Audio Metadata API](https://www.bytescale.com/docs/audio-processing-api/reference.md#audio-metadata-api) allows you to extract the audio file's duration, codec, and more.

To extract an audio file's duration using JavaScript:

```html
<!DOCTYPE html>
<html>
<body>
  <p>Please wait, loading audio metadata...</p>
  <script>
    async function getAudioDuration() {
      const response = await fetch("https://upcdn.io/W142hJk/audio/launch.mp4?f=meta");
      const jsonData = await response.json();
      const audioTrack = (jsonData.tracks ?? []).find(x => x.type === "Audio");
      if (audioTrack === undefined) {
        alert("Cannot find audio metadata.")
      }
      else {
        alert(`Duration (seconds): ${audioTrack.duration}`)
      }
    }
    getAudioDuration().then(() => {}, e => alert(`Error: ${e}`))
  </script>
</body>
</html>
```

<a id="waiting-for-transcoding"></a>

## Waiting for Transcoding

Bytescale transcodes an audio file the first time its URL is requested. Until the transcode finishes, the URL does not return the audio file:

- A `/audio/` URL with an output format, such as `?f=mp3`, returns 200 with JSON that describes the transcode job. Its `status` moves from `Pending` to `Running` to `Succeeded`, and `summary.result.artifactUrl` then holds the URL of the audio file.
- The audio file's URL, which is the same URL with `&a=/audio.mp3` added, returns 404 with the same JSON until the file is ready. After that it returns the audio file. Requesting this URL also starts the transcode.

The 404 response while the job runs:

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessAudioJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessAudioJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916631402,
  "status": "Running",
  "summary": {
    "progress": 27,
    "progressLastUpdated": 1686916631402
  }
}
```

`summary.progress` is the percentage complete. If the job fails, the URL keeps returning 404 and `status` is `Failed`.

Give the `<audio>` element the audio file's URL once the artifact request succeeds. A browser does not retry after a 404. If the artifact request returns 404 with a transcode job still in progress, request the URL again after a few seconds. Stop and report the error for other failures, or if the job's `status` is `Failed` or `Cancelled`. The [embed code](https://www.bytescale.com/docs/audio-processing-api.md#embedding-audio) handles these checks.

A transcoded file is kept in the [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md), so from then on its URL returns the audio file straight away.

<a id="supported-file-types"></a>

## Supported Inputs

The Audio Processing API can transcode audio from [video](https://www.bytescale.com/docs/audio-processing-api.md#supported-video-inputs) and [audio](https://www.bytescale.com/docs/audio-processing-api.md#supported-audio-inputs) files:

<a id="supported-audio-inputs"></a>

### Supported Input Audio

The Audio Processing API can transcode audio from the following **audio inputs**:

| File Extension(s) | Audio Container | Audio Codecs |
| --- | --- | --- |
| .aac, .mp4, .m4a | MPEG-4 | AAC |
| .aif, .aiff | Audio Interchange File Format (AIFF) | AIFF, PCM |
| .ac3 | Dolby Digital Audio | Dolby Digital (AC3) |
| .eac3 | Dolby Digital Plus | Dolby Digital Plus (EAC3) |
| .mp3 | MPEG-1 Layer 3 | MP3, MPEG Audio |
| .ts, .m2ts | MPEG-2 TS | MPEG Audio, PCM |
| .wav | Waveform Audio File | PCM |
| .fla, .flac | FLAC | FLAC |
| .wma, .asf | Advanced Systems Format (ASF) | WMA, WMA2, WMA Pro |
| .mka | Matroska Audio Container | Opus, FLAC |
| .oga | OGA | Opus, Vorbis, FLAC |
| .dde | Dolby E | Dolby E |
| .amr | Adaptive Multi-Rate (AMR) | AMR-NB, AMR-WB |
| .gsm | GSM Audio | GSM |

<a id="supported-video-inputs"></a>

### Supported Input Videos

The Audio Processing API can transcode audio from the following **video inputs**:

| File Extension(s) | Video Container | Video Codecs |
| --- | --- | --- |
| .gif | No Container | GIF 87a, GIF 89a |
| .m2v, .mpeg, .mpg | No Container | AVC (H.264), DV/DVCPRO, HEVC (H.265), MPEG-1, MPEG-2 |
| .3g2 | 3G2 | AVC (H.264), H.263, MPEG-4 part 2 |
| .3gp | 3GP | AVC (H.264), H.263, MPEG-4 part 2 |
| .wmv | Advanced Systems Format (ASF) | VC-1 |
| .flv | Adobe Flash | AVC (H.264), Flash 9 File, H.263 |
| .avi | Audio Video Interleave (AVI) | Uncompressed, Canopus HQ, DivX/Xvid, DV/DVCPRO, MJPEG |
| .mxf | Interoperable Master Format (IMF) | Apple ProRes, JPEG 2000 (J2K) |
| .mxf | Material Exchange Format (MXF) | Uncompressed, AVC (H.264), AVC Intra 50/100, Apple ProRes (4444, 4444 XQ, 422, 422 HQ, LT, Proxy), DV/DVCPRO, DV25, DV50, DVCPro HD, JPEG 2000 (J2K), MPEG-2, Panasonic P2, SonyXDCam, SonyXDCam MPEG-4 Proxy, VC-3 |
| .mkv | Matroska | AVC (H.264), MPEG-2, MPEG-4 part 2, PCM, VC-1 |
| .mpg, .mpeg, .m2p, .ps | MPEG Program Streams (MPEG-PS) | MPEG-2 |
| .m2t, .ts, .tsv | MPEG Transport Streams (MPEG-TS) | AVC (H.264), HEVC (H.265), MPEG-2, VC-1 |
| .dat, .m1v, .mpeg, .mpg, .mpv | MPEG-1 System Streams | MPEG-1, MPEG-2 |
| .mp4, .mpeg4 | MPEG-4 | Uncompressed, DivX/Xvid, H.261, H.262, H.263, AVC (H.264), AVC Intra 50/100, HEVC (H.265), JPEG 2000, MPEG-2, MPEG-4 part 2, VC-1 |
| .mov, .qt | QuickTime | Uncompressed, Apple ProRes (4444, 4444 XQ, 422, 422 HQ, LT, Proxy), DV/DVCPRO, DivX/Xvid, H.261, H.262, H.263, AVC (H.264), AVC Intra 50/100, HEVC (H.265), JPEG 2000 (J2K), MJPEG, MPEG-2, MPEG-4 part 2, QuickTime Animation (RLE) |
| .webm | WebM | VP8, VP9 |

> Some codec profiles are not supported by Bytescale. It is worth noting that AVC (H.264) High 4:4:4 Predictive is currently not supported. We aim to provide a full list of supported profiles in the near future.

<a id="pricing"></a>

## Audio pricing

The Audio Processing API is available on all Bytescale Plans.

<a id="price-list"></a>

### Audio price list

Your processing quota (see [pricing](https://www.bytescale.com/pricing)) is consumed by the output audio file's duration multiplied by a "processing multiplier": the codec of your output audio file determines the "processing multiplier" that will be used.

Audio files can be played an unlimited number of times.

Your processing quota will only be deducted once per URL: for the very first request to the URL.

There is a minimum billable duration of 10 seconds per audio file.

> **Audio billing example:**
>
> A 60-second audio file encoded to AAC would consume 45 seconds (60 × 0.75) from your monthly processing quota.
>
> If the audio file is initially played in January 2026, and is then played 100k times for the following 2 years, then you would be billed 45 seconds in January 2026 and 0 seconds in all the following months. (This assumes you never clear your [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md)).

| Codec | Processing Multiplier |
| --- | --- |
| AAC | 0.75 |
| MP3 | 0.75 |
| WAV | 1.15 |

<a id="hls-price"></a>

### HLS audio pricing

When using `f=hls-aac`, your processing quota is consumed per HLS variant.

The default behavior for HLS outputs is to produce one HLS AAC variant.

You can change this behavior using the querystring parameters documented on this page.

> **Real-time HLS pricing** Deprecated
>
> For existing `f=hls-aac-rt` URLs, each real-time variant (`rt=true` or `rt=auto`) adds 10 seconds to its billable duration.
>
> Given an input audio file of 60 seconds and the querystring `?f=hls-aac-rt&br=64&br=128&br=256&rt=false`, you would be billed:
>
> - 3×60 seconds for 3× HLS variants (`br=64&br=128&br=256`).
> - 2×10 seconds for 2× HLS variants using real-time transcoding.
>
>   - The first two variants on the querystring (`br=64&br=128`) do not specify `rt` parameters, so will default to `rt=auto`.
>   - Per the pricing above, real-time variants incur an additional 10 seconds of billable duration.
> - 200 seconds total billed duration: 3×60 + 2×10
