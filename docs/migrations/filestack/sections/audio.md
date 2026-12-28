> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="audio"></a>

## Audio transformations

Filestack has no audio task: audio goes through `video_convert` with an audio preset. Bytescale has a separate Audio Processing API, so use an `/audio/` URL. It accepts video files too, which is how you extract the audio track from a video.

Replace `AUDIO_HANDLE` in the Filestack example with a handle for an audio file.

A Bytescale `/audio/` URL returns JSON that describes the transcoding job. To get the audio itself, add the `a` parameter to the same URL, for example `&a=/audio.mp3`. That URL returns 404 with the job's status until the audio is ready, then it returns the audio, so you can use it as the address of the audio in your app.

For every parameter and its accepted values, see the [Audio Processing API](https://www.bytescale.com/docs/audio-processing-api.md).

<a id="audio-format"></a>

### Output format

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `video_convert=preset:mp3`<br>`video_convert=audio_codec:libmp3lame` | `f=mp3` | MP3. Always set `f`: without it, an `/audio/` URL returns a web page with an audio player. |
| `video_convert=preset:aac`<br>`video_convert=audio_codec:libfdk_aac` | `f=aac` | AAC, as an `.aac` file. |
| `video_convert=preset:wav`<br>`video_convert=audio_codec:pcm_s16le` | `f=wav-riff` | WAV. Use `f=wav-rf64` for output larger than 4 GB. |
| `video_info` | `f=meta` | Returns JSON describing the audio, such as its duration and codec. |

<a id="audio-encoding"></a>

### Encoding

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `video_convert=audio_bitrate:<kbps>` | `br=<number>` | Kilobits per second. Bytescale accepts a fixed list of values for each format, such as 96, 128, 192 and 256. |
| `video_convert=audio_sample_rate:<Hz>` | `sr=<number>` | Filestack takes hertz and Bytescale takes kilohertz, so divide by 1000: `audio_sample_rate:44100` becomes `sr=44.1`. |

<a id="audio-trimming"></a>

### Trimming

| Filestack | Bytescale | Notes |
| --- | --- | --- |
| `video_convert=clip_offset:<hh:mm:ss>` | `ts=<seconds>` | Where the output starts, in seconds. |
| `video_convert=clip_length:<hh:mm:ss>` | `te=<seconds>` | Bytescale takes the time where the clip ends, not its length, so add the offset to the length. |

Example

Convert to MP3 at 128 kbps

Filestack `https://cdn.filestackcontent.com/video_convert=preset:mp3,audio_bitrate:128/AUDIO_HANDLE`

Bytescale `https://upcdn.io/W142hJk/audio/example.mp3?f=mp3&br=128`
