// === Module 13333: getSearchQueryContentCounts ===

// Module 13333 (getSearchQueryContentCounts)
import QueryTokenizer from "QueryTokenizer" /* 13313 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/tracking/getSearchQueryContentCounts.tsx");

export function getSearchQueryContentCounts(tokenizeQueryResult) {
  const found = tokenizeQueryResult.filter((type) => type.type === QueryTokenizer.NON_TOKEN_TYPE);
  const mapped = found.map((getFullMatch) => getFullMatch.getFullMatch());
  const str = mapped.join(" ");
  const parts = mapped.join(" ").trim().split(/\s+/);
  const found1 = parts.filter((item) => item.length > 0);
  const str2 = mapped.join(" ").trim();
  return { search_query_content_char_count: found1.reduce((acc, item) => acc + Array.from(item).length, 0), search_query_content_word_count: found1.length };
}