// === Module 21269: FavoritesPseudoGuild ===

// Module 21269 (FavoritesPseudoGuild)
import util from "util" /* 1114 */;
import FavoritesGuildChannelList from "FavoritesGuildChannelList" /* 18755 */;
import FavoriteStore from "FavoriteStore" /* 5517 */;

require = fn;
let closure_3 = fn(18756).createFavoritesGuildChannelRecord;
const FavoritesConstants = fn(5518);
({ FAVORITES_GUILD_RECORD: closure_4, FAVORITES_RAW_GUILD_ID } = FavoritesConstants);
const SearchTypes = fn(1071).SearchTypes;
let obj = { identity: null, channels: null };
let obj2 = {
  id: fn(1072).FAVORITES,
  aliases: null,
  getGuildRecord() {
    return React4;
  },
  getDisplayName() {
    const intl = util.intl;
    return intl.string(util.t.wMWyci);
  }
};
let items = [FAVORITES_RAW_GUILD_ID];
obj2.aliases = items;
obj.identity = obj2;
const obj3 = {
  stores: null,
  containsChannel(channel) {
    return FavoriteStore.isChannelOrParentFavorited(channel);
  },
  getChannelList: function getFavoritesChannelList() {
    return FavoritesGuildChannelList.computeFavoritesState();
  },
  getChannelRecords: function getFavoriteChannelRecords(fn) {
    items = [];
    const favoriteChannels = FavoriteStore.getFavoriteChannels();
    for (const key10009 in favoriteChannels) {
      let tmp5 = arg0(key10009);
      if (null == tmp5) {
        continue;
      } else {
        let arr = items.push(closure_3(favoriteChannels, favoriteChannels[key10009], tmp5));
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
  }
};
const items1 = [FavoriteStore];
obj3.stores = items1;
obj.channels = obj3;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/FavoritesPseudoGuild.tsx");

export const favoritesDescriptor = obj;