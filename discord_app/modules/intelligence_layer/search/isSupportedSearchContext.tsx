// discord_app/modules/intelligence_layer/search/isSupportedSearchContext.tsx
import Constants from "../../../Constants.tsx";
import FavoritesUtils from "../../favorites/FavoritesUtils.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const SearchTypes = Constants.SearchTypes;
const result = size.fileFinishedImporting("modules/intelligence_layer/search/isSupportedSearchContext.tsx");

export function isSupportedSearchContext(type) {
  let tmp2 = type.type === SearchTypes.GUILD || type.type === tmp.GUILD_CHANNEL;
  if (tmp2) {
    tmp2 = !FavoritesUtils.isFavoritesGuildId(type.guildId);
  }
  return tmp2;
}
