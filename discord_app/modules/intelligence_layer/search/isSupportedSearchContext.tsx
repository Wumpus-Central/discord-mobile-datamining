// === Module 13116: isSupportedSearchContext ===

// Module 13116 (isSupportedSearchContext)
import Constants from "Constants" /* 1071 */;
import FavoritesUtils from "FavoritesUtils" /* 5092 */;
import size from "module_2" /* 2 */;

const SearchTypes = Constants.SearchTypes;
const result = size.fileFinishedImporting("modules/intelligence_layer/search/isSupportedSearchContext.tsx");

export function isSupportedSearchContext(type) {
  let tmp2 = type.type === SearchTypes.GUILD || type.type === tmp.GUILD_CHANNEL;
  if (tmp2) {
    tmp2 = !FavoritesUtils.isFavoritesGuildId(type.guildId);
  }
  return tmp2;
}