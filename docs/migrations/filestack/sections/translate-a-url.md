> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="translate-a-url"></a>

## Step 1: Translate your URLs

Paste a URL into the translator, check a whole list at once, or call the API from a script or an AI agent. Each result says which of your tasks match Filestack exactly.

<a id="translate-api"></a>

### Translate URLs with the API

The translator is a public API endpoint. It needs no API key, so you can call it from a migration script, or have an AI agent call it for each Filestack URL it finds in your code.

Send the `url` to translate. Set `provider` to `Filestack` to request only that translation.

```bash
curl "https://api.bytescale.com/v2/migrations/translate" \
  -H "Content-Type: application/json" \
  -d '{ "provider": "Filestack", "url": "https://cdn.filestackcontent.com/resize=width:400,height:300,fit:crop/output=format:webp/pdn7PhZdT02GoYZCVYeF" }'
```

The `providers` object contains each translation under its provider name. Omit `provider` to get a result for every provider that can translate the URL. Each result includes the Bytescale URL and what became of each part.

```json
{
  "providers": {
    "Filestack": {
      "url": "https://upcdn.io/YOUR_ACCOUNT_ID/image/pdn7PhZdT02GoYZCVYeF?w=400&h=300&fit=crop&crop=center&f=webp",
      "match": "Closest",
      "parts": [
        {
          "from": "cdn.filestackcontent.com",
          "to": "upcdn.io/YOUR_ACCOUNT_ID/image",
          "match": "Exact",
          "description": "Your Bytescale account ID identifies your account. `/image/` is the Image Processing API."
        },
        {
          "from": "resize=width:400,height:300,fit:crop",
          "to": "w=400&h=300&fit=crop&crop=center",
          "match": "Exact",
          "description": "Fills both dimensions exactly and crops what overflows."
        },
        {
          "from": "output=format:webp",
          "to": "f=webp",
          "match": "Exact",
          "description": "The output format."
        },
        {
          "from": "pdn7PhZdT02GoYZCVYeF",
          "to": "/pdn7PhZdT02GoYZCVYeF",
          "match": "Closest",
          "description": "Bytescale addresses a file by its path, not a handle. Replace this with the file's path in your Bytescale account."
        }
      ]
    }
  }
}
```

To use your own account in the Bytescale URL, send `accountId`. To put the file under a folder such as `/assets`, send its path as `folderPath`.

Each part has a `match`. The overall match for that provider is the least exact part.

- `Exact`: Bytescale does the same thing.
- `Closest`: Bytescale currently has no exact equivalent, or a value needs checking, such as a file path. The part's `description` says what differs.
- `Unsupported`: the part was left out of the Bytescale URL. Its `description` says why.

To migrate many URLs, translate each distinct URL once. Replace a URL automatically when its `match` is `Exact`, and review the others:

```javascript
const accountId = "W142hJk"; // Replace with your account ID.
const provider = "Filestack";

function isBytescaleDeliveryUrl(url) {
  if (typeof url !== "string" || !url.startsWith("https://upcdn.io/")) return false;
  // A printed URL must be safe to copy as a single token.
  if (/[\s\x00-\x1f\x7f-\x9f#]/.test(url)) return false;
  const { origin, pathname } = new URL(url);
  // Compare the path as written and keep the API's query spelling.
  const [urlWithoutQuery] = url.split("?", 1);
  return (
    origin === "https://upcdn.io" &&
    urlWithoutQuery === origin + pathname &&
    /^\/[^/]+\/(?:archive|audio|image|raw|video)\//.test(pathname)
  );
}

async function translate(url) {
  const response = await fetch("https://api.bytescale.com/v2/migrations/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, accountId, provider })
  });
  if (response.status === 429) {
    throw new Error("Rate limit reached. Retry this URL later.");
  }
  const body = await response.json().catch(() => undefined);
  if (!response.ok || body === undefined) {
    throw new Error(body?.error?.message ?? `Translation failed (HTTP ${response.status}).`);
  }
  const translation = body.providers?.[provider];
  if (translation === undefined) {
    throw new Error("No translation returned for " + provider + ".");
  }
  if (!isBytescaleDeliveryUrl(translation?.url)) {
    throw new Error("Invalid Bytescale URL for " + provider + ".");
  }
  return translation;
}

// Replace with the URLs your app uses today, e.g. read from your database or found in your code.
const urls = ["https://cdn.filestackcontent.com/resize=width:400,height:300,fit:crop/output=format:webp/pdn7PhZdT02GoYZCVYeF"];

for (const url of new Set(urls)) {
  try {
    const { url: bytescaleUrl, match, parts } = await translate(url);
    if (match === "Exact") {
      console.log(`${url} -> ${bytescaleUrl}`);
    } else {
      // Verify the candidate file path and these parts before using the Bytescale URL.
      const toReview = parts.filter(part => part.match !== "Exact");
      console.log(`Review ${url} -> ${bytescaleUrl}:`, toReview);
    }
  } catch (error) {
    console.error(`Could not translate ${url}:`, error.message);
  }
  // Pace requests below the API's limit of 300 requests per minute per address.
  await new Promise(resolve => setTimeout(resolve, 210));
}
```

An AI agent migrating your code should do the same: translate each distinct URL with the API instead of by hand, apply the `Exact` results, and show you the other parts with their descriptions before it changes them.

The API translates Cloudinary, Filestack and Uploadcare URLs, at up to 300 requests a minute from one IP address. A URL it cannot translate returns a `400` response with an `error.message` that says why.
