// === Module 5176: FavoritesPseudoGuild ===

// Module 5176 (FavoritesPseudoGuild)
import FavoriteStore from "FavoriteStore" /* 5177 */;

let closure_1 = fn(5182).createFavoritesGuildChannelRecord;
const FavoritesConstants = fn(5178);
({ FAVORITES_GUILD_RECORD: c2, FAVORITES_RAW_GUILD_ID } = FavoritesConstants);
const SearchTypes = fn(1071).SearchTypes;
let obj = {
  id: fn(1072).FAVORITES,
  aliases: null,
  stores: null,
  getGuildRecord() {
    return React2;
  },
  containsChannel(channel) {
    return FavoriteStore.isChannelOrParentFavorited(channel);
  },
  getSearchContext: function getFavoritesSearchContext(isPrivate) {
    if (null == isPrivate) {
      return null;
    } else if (isPrivate.isPrivate()) {
      const obj2 = { type: SearchTypes.CHANNEL, channelId: isPrivate.id };
      return obj2;
    } else {
      const guildId = isPrivate.getGuildId();
      let tmp2 = null;
      if (null != guildId) {
        const obj = { type: SearchTypes.GUILD_CHANNEL, guildId, channelId: isPrivate.id };
        tmp2 = obj;
      }
      return tmp2;
    }
  },
  getChannelRecords: function getFavoriteChannelRecords(fn) {
    items = [];
    const favoriteChannels = FavoriteStore.getFavoriteChannels();
    for (const key10009 in favoriteChannels) {
      let tmp5 = arg0(key10009);
      if (null == tmp5) {
        continue;
      } else {
        let arr = items.push(closure_1(favoriteChannels, favoriteChannels[key10009], tmp5));
        continue;
      }
      continue;
    }
    return items;
  },
  getCategoryRecords: function getFavoriteCategoryRecords() {
    items = [];
    for (const key10006 in FavoriteStore.getFavoriteChannels()) {
      let categoryRecord = FavoriteStore.getCategoryRecord(key10006);
      if (null == categoryRecord) {
        continue;
      } else {
        let arr = items.push(categoryRecord);
        continue;
      }
      continue;
    }
    return items;
  }
};
let items = [FAVORITES_RAW_GUILD_ID];
obj.aliases = items;
const items1 = [FavoriteStore];
obj.stores = items1;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/FavoritesPseudoGuild.tsx");

export const favoritesDescriptor = obj;