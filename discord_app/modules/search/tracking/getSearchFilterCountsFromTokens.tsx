// discord_app/modules/search/tracking/getSearchFilterCountsFromTokens.tsx
import Constants from "../../../Constants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const SearchTokenTypes = Constants.SearchTokenTypes;
const result = size.fileFinishedImporting("modules/search/tracking/getSearchFilterCountsFromTokens.tsx");

export function getSearchFilterCountsFromTokens(tokenizeQueryResult) {
  filter_in_count = 0;
  filter_from_count = 0;
  filter_mentions_count = 0;
  filter_has_count = 0;
  filter_before_count = 0;
  filter_during_count = 0;
  filter_after_count = 0;
  filter_pinned_count = 0;
  filter_author_type_count = 0;
  const item = tokenizeQueryResult.forEach((type) => {
    if (type.type === SearchTokenTypes.ANSWER_IN) {
      closure_0 = closure_0 + 1;
    } else if (type.type === SearchTokenTypes.ANSWER_USERNAME_FROM) {
      closure_1 = closure_1 + 1;
    } else if (type.type === SearchTokenTypes.ANSWER_USERNAME_MENTIONS) {
      closure_2 = closure_2 + 1;
    } else if (type.type === SearchTokenTypes.ANSWER_HAS) {
      closure_3 = closure_3 + 1;
    } else if (type.type === SearchTokenTypes.ANSWER_BEFORE) {
      closure_4 = closure_4 + 1;
    } else if (type.type === SearchTokenTypes.ANSWER_ON) {
      closure_5 = closure_5 + 1;
    } else if (type.type === SearchTokenTypes.ANSWER_AFTER) {
      closure_6 = closure_6 + 1;
    } else if (type.type === SearchTokenTypes.ANSWER_PINNED) {
      closure_7 = closure_7 + 1;
    } else if (type.type === SearchTokenTypes.ANSWER_AUTHOR_TYPE) {
      closure_8 = closure_8 + 1;
    }
  });
  return {
    filter_in_count,
    filter_from_count,
    filter_mentions_count,
    filter_has_count,
    filter_before_count,
    filter_during_count,
    filter_after_count,
    filter_pinned_count,
    filter_author_type_count,
  };
}
