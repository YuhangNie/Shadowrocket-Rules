const PROMOTED_KEYS = [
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

const STRUCTURE_STRING_KEYS = [
  "entryId",
  "entryIdentifier",
  "displayType",
  "__typename",
  "itemType",
  "tweetDisplayType",
];

const PROMOTED_VALUE_RE = /(^|[-_])(promoted|sponsored|adslot|ad_slot)([-_]|$)|promoted(tweet|trend|content|metadata|entry)/i;

const NON_TIMELINE_SUBTREES = new Set([
  "user_results",
  "users",
  "entities",
  "extended_entities",
  "card",
  "quoted_status_result",
  "quoted_status",
  "retweeted_status_result",
]);

const SKIP_SUBTREES = new Set([
  ...NON_TIMELINE_SUBTREES,
  "entries",
  "items",
  "moduleItems",
  "tweets",
  "timeline",
]);

const ARRAY_CONTAINERS = new Set(["entries", "items", "moduleItems", "tweets", "timeline"]);
const OBJECT_CONTAINERS = new Set(["entry", "item", "tweet"]);

function isTruthyPromotedValue(value) {
  if (value === null || value === undefined || value === false || value === 0 || value === "") {
    return false;
  }
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  if (typeof value === "object") {
    return Object.keys(value).length > 0;
  }
  return true;
}

function containsPromoted(node, depth) {
  if (!node || depth > 14) return false;
  if (Array.isArray(node)) {
    return node.some((item) => containsPromoted(item, depth + 1));
  }
  if (typeof node !== "object") return false;

  for (const key of PROMOTED_KEYS) {
    if (Object.prototype.hasOwnProperty.call(node, key) && isTruthyPromotedValue(node[key])) {
      return true;
    }
  }

  for (const key of STRUCTURE_STRING_KEYS) {
    if (typeof node[key] === "string" && PROMOTED_VALUE_RE.test(node[key])) {
      return true;
    }
  }

  for (const [key, value] of Object.entries(node)) {
    if (SKIP_SUBTREES.has(key)) continue;
    if (value && typeof value === "object" && containsPromoted(value, depth + 1)) {
      return true;
    }
  }

  return false;
}

function prune(node, parentKey, state) {
  if (Array.isArray(node)) {
    const checkItems = ARRAY_CONTAINERS.has(parentKey);
    const out = [];
    for (const item of node) {
      if (checkItems && containsPromoted(item, 0)) {
        state.modified = true;
        continue;
      }
      out.push(prune(item, parentKey, state));
    }
    return out;
  }

  if (!node || typeof node !== "object") return node;

  const out = {};
  for (const [key, value] of Object.entries(node)) {
    if (NON_TIMELINE_SUBTREES.has(key)) {
      out[key] = value;
      continue;
    }
    if (OBJECT_CONTAINERS.has(key) && containsPromoted(value, 0)) {
      state.modified = true;
      continue;
    }
    out[key] = prune(value, key, state);
  }
  return out;
}

try {
  const body = ($response && typeof $response.body === "string") ? $response.body : "";
  const trimmed = body.trim();
  if (!trimmed || (trimmed[0] !== "{" && trimmed[0] !== "[")) {
    $done({});
  } else {
    const data = JSON.parse(trimmed);
    const state = { modified: false };
    const cleaned = prune(data, "", state);
    if (state.modified) {
      $done({ body: JSON.stringify(cleaned) });
    } else {
      $done({});
    }
  }
} catch (error) {
  console.log("x-ads-clean error: " + error);
  $done({});
}
