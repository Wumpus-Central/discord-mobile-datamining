// discord_app/modules/search/tracking/getSearchQueryContentCounts.tsx
import QueryTokenizer from "../../../lib/QueryTokenizer.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/search/tracking/getSearchQueryContentCounts.tsx");

export function getSearchQueryContentCounts(tokenizeQueryResult) {
  const found = tokenizeQueryResult.filter((type) => type.type === QueryTokenizer.NON_TOKEN_TYPE);
  const mapped = found.map((getFullMatch) => getFullMatch.getFullMatch());
  const str = mapped.join(" ");
  const parts = mapped.join(" ").trim().split(/\s+/);
  const found1 = parts.filter((item) => item.length > 0);
  const str2 = mapped.join(" ").trim();
  return {
    search_query_content_char_count: found1.reduce((acc, item) => acc + Array.from(item).length, 0),
    search_query_content_word_count: found1.length,
  };
}
