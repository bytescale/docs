> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/audio-processing-api/join

# Add an intro or outro

Put the same ending on every episode, or join several recordings into one.

…/audio/site/example.wav?f=mp3&append=/outro.mp3

Original

Result

<a id="add"></a>

## Add another recording

`append` takes the file path of a recording in the same account. It plays after the one in the URL.

- `append=/outro.mp3`  
  The episode, then the outro
- `append=/part-2.mp3&append=/outro.mp3`  
  Three in a row, in the order you list them

For an intro, start with its URL and append the episode to it.

<a id="shorten"></a>

## Shorten or repeat a part

Settings before an `append` change the first recording. Settings after it change the one you added.

**`te=600&append=/outro.mp3&te=5`**

The first ten minutes, then 5 seconds of the outro.

**`rp=2&append=/outro.mp3`**

The recording twice, then the outro.

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/audio.mp3`. That gives you the finished file:

```html
<audio
  controls
  src="https://upcdn.io/abc1234/audio/site/example.wav!f=mp3&append=/outro.mp3&a=/audio.mp3"
></audio>
```

The first request starts the conversion. Until it’s done, that URL returns a 404 with the progress, so open it once before you publish. The result is then kept, and every later visit plays it straight away.

```
{
  "status": "Running",
  "summary": { "progress": 27 }
}
```

<a id="parameters"></a>

## Parameters

Every value and default is in the audio API reference:

- [append](https://www.bytescale.com/docs/audio-processing-api/reference.md#append)
- [rp](https://www.bytescale.com/docs/audio-processing-api/reference.md#rp)
- [ts](https://www.bytescale.com/docs/audio-processing-api/reference.md#ts)
- [te](https://www.bytescale.com/docs/audio-processing-api/reference.md#te)
