> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/rules/expiring-files

# Expiring Files with TTLs

Bytescale supports Time To Live (TTL) rules for files. This allows you to automatically delete specific files after a certain period of time.

<a id="using-ttls"></a>

## Using TTLs

<a id="1-create-a-ttl-rule"></a>

### 1) Create a TTL Rule

Open the TTL rules page in the [Bytescale Dashboard](https://www.bytescale.com/dashboard/rules/ttls).

![Add a new file TTL](https://assets.bytescale.com/website/d944d571e30478fc725b3c3ecd237f87.webp)

<a id="2-define-your-ttl-rule"></a>

### 2) Define your TTL Rule

Define a TTL rule to delete files uploaded with the `my_example_project` tag after `1 hour`:

![Configure your file TTL](https://assets.bytescale.com/website/205b58ef87bd1b103be69c585a7353ce.webp)

> **Note:** TTL rules only take effect on files uploaded after the TTL rule is created/updated.

<a id="3-using-your-ttl-rule"></a>

### 3) Using your TTL Rule

To use your TTL rule, you must tag your uploads with the `my_example_project` tag.

You can tag uploads automatically via your API key's settings:

<a id="3.1-edit-an-api-key"></a>

### 3.1) Edit an API Key

Open the API keys page in the [Bytescale Dashboard](https://www.bytescale.com/dashboard/security/api_keys).

![Edit your API key](https://assets.bytescale.com/website/1dd9b1cba4b90e2b5efe52234777a5ac.webp)

<a id="3.2-add-the-tag-to-your-api-key"></a>

### 3.2) Add the tag (to your API Key)

This will automatically tag all uploads (made using this API key) with the `my_example_project` tag:

![Add a tag to your API key](https://assets.bytescale.com/website/7a11ed683a32a3bcf04f3f67f246efe5.webp)![Set the tag for your API key](https://assets.bytescale.com/website/8106463aa72244018f57cef917c79d5f.webp)

<a id="3.3-save-changes-to-your-api-key"></a>

### 3.3) Save changes (to your API Key)

After saving changes to your API key, all uploads made using this API key will expire after `1 hour`.

![Save changes to your API key](https://assets.bytescale.com/website/6ab862cc349c18c1f774166a6101c33d.webp)

> **Note:** files are typically deleted within 2 minutes of expiration.
