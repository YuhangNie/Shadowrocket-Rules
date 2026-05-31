function containsPromoted(node, depth) {
  if (!node || depth > 14) return false;
  if (Array.isArray(node)) {
    return node.some((item) => containsPromoted(item, depth + 1));
  }
  if (typeof node !== "object") return false;

  const promotedKeys = [
    "promoted",
    "promotedContent",
    "promotedContentType",
    "promotedMetadata",
    "promoted_metadata",
    "promotedTrend",
    "promotedTrendMetadata",
    "promotedTweet",
    "promotedTweetMetadata",
    "sponsored",
    "sponsoredContent",
  ];

  for (const key of promotedKeys) {
    if (Object.prototype.hasOwnProperty.call(node, key) && node[key] !== null && node[key] !== false) {
      return true;
    }
  }

  const stringKeys = [
    "entryId",
    "entryIdentifier",
    "displayType",
    "__typename",
    "itemType",
    "name",
    "socialContext",
    "tweetDisplayType",
    "type",
  ];
  for (const key of stringKeys) {
    if (typeof node[key] === "string" && /(promoted|sponsored|advertiser|adslot|ad_slot)/i.test(node[key])) return true;
  }

  for (const value of Object.values(node)) {
    if (value && typeof value === "object" && containsPromoted(value, depth + 1)) {
      return true;
    }
  }

  return false;
}

function prune(node, parentKey) {
  if (Array.isArray(node)) {
    return node
      .map((item) => {
        if (["entries", "items", "moduleItems", "tweets", "timeline"].includes(parentKey) && containsPromoted(item, 0)) {
          return null;
        }
        return prune(item, parentKey);
      })
      .filter((item) => item !== null);
  }

  if (!node || typeof node !== "object") return node;

  const out = {};
  for (const [key, value] of Object.entries(node)) {
    if ((key === "entry" || key === "item" || key === "tweet") && containsPromoted(value, 0)) {
      continue;
    }

    const cleaned = prune(value, key);
    if (cleaned !== null) {
      out[key] = cleaned;
    }
  }
  return out;
}

try {
  const body = $response.body || "";
  if (!body.trim()) {
    $done({});
  } else {
    const data = JSON.parse(body);
    const cleaned = prune(data, "");
    $done({ body: JSON.stringify(cleaned) });
  }
} catch (error) {
  console.log("x-ads-clean error: " + error);
  $done({});
}
