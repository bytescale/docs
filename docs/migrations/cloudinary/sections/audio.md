> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/cloudinary

Section of: [Migrate from Cloudinary to Bytescale](https://www.bytescale.com/docs/migrations/cloudinary.md)

<a id="audio"></a>

## Audio transformations

Cloudinary delivers audio through `/video/upload/`: an audio file, or a video file requested with an audio extension. Bytescale has a separate Audio Processing API, so use an `/audio/` URL. It accepts video files too, which is how you extract the audio track from a video.

As with video, a Cloudinary URL returns the audio itself, while a Bytescale `/audio/` URL starts a transcoding job.

A Bytescale `/audio/` URL returns JSON that describes the transcoding job. To get the audio itself, add the `a` parameter to the same URL, for example `&a=/audio.mp3`. That URL returns 404 with the job's status until the audio is ready, then it returns the audio, so you can use it as the address of the audio in your app.

For every parameter and its accepted values, see the [Audio Processing API](https://www.bytescale.com/docs/audio-processing-api.md).

<a id="audio-format"></a>

### Output format

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `.mp3`<br>`ac_mp3` | `/audio/`<br>`f=mp3` | MP3. Always set `f`: without it, an `/audio/` URL returns a web page with an audio player. |
| `.aac`<br>`ac_aac` | `f=aac` | AAC. |
| `.wav` | `f=wav-riff` | WAV. Use `f=wav-rf64` for output larger than 4 GB. |
| `ac_pcm24` | `bit-depth=24` | 24-bit PCM. Use with `f=wav-riff` or `f=wav-rf64`. The Cloudinary URL must request WAV output. |
| `vc_none` |  | Nothing to add. Requesting a video through `/audio/` returns its audio track only. |

<a id="audio-encoding"></a>

### Bitrate and sample rate

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `br_<n>k` | `br=<int>` | The audio bitrate, in kilobits per second: `br_128k` becomes `br=128`. Bytescale takes one of a fixed list of values for each format, so use the nearest. |
| `af_<Hz>` | `sr=<number>` | The sample rate. Cloudinary takes hertz and Bytescale takes kilohertz: `af_44100` becomes `sr=44.1`. |

<a id="audio-trimming"></a>

### Trimming and joining

| Cloudinary | Bytescale | Notes |
| --- | --- | --- |
| `so_<seconds>` | `ts=<seconds>` | The start time, in seconds. |
| `eo_<seconds>` | `te=<seconds>` | The end time, in seconds from the start of the original audio. |
| `du_<seconds>` | `te=<seconds>` | A length on Cloudinary and an end time on Bytescale: `so_2,du_3` becomes `ts=2&te=5`. |
| `fl_splice,l_audio:<public_id>/fl_layer_apply` | `append=<path>` | Joins another audio file to the end. Repeat `append` to join several. |
| `e_loop:<n>` | `rp=<int>` | Repeats the audio. Add 1, because Bytescale counts every play: `e_loop:2` becomes `rp=3`. |

Example

Extract a video's audio track as a 128 kbps MP3

Cloudinary `https://res.cloudinary.com/demo/video/upload/br_128k/dog.mp3`

Bytescale `https://upcdn.io/W142hJk/audio/launch.mp4?f=mp3&br=128`
