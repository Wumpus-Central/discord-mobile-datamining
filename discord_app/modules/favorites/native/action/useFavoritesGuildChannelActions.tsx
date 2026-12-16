// discord_app/modules/favorites/native/action/useFavoritesGuildChannelActions.tsx
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import GuildMemberStore from "../../../../stores/GuildMemberStore.tsx";
import FavoriteStore from "../../FavoriteStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/action/useFavoritesGuildChannelActions.tsx");

export default function useFavoritesGuildChannelActions(channelId) {
  _require = channelId;
  const context = noop.useContext(waitForClose(7726));
  waitForClose = undefined;
  if (context != null) {
    waitForClose = context.waitForClose;
  }
  dependencyMap = noop.useRef(false);
  let isFavoritableChannelResult = require("FavoritesUtils").isFavoritableChannel(channelId);
  let obj2 = require("FavoritesUtils");
  items = [FavoriteStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => FavoriteStore.isFavorite(channelId.id));
  let obj3 = require("initialize");
  const isFavoritesGuildSelected = require("FavoritesHooks").useIsFavoritesGuildSelected();
  let obj4 = require("FavoritesHooks");
  const items1 = [GuildMemberStore, AuthenticationStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => {
    let isMemberResult = null == channelId.guild_id;
    if (!isMemberResult) {
      isMemberResult = GuildMemberStore.isMember(tmp.guild_id, AuthenticationStore.getId());
    }
    return isMemberResult;
  });
  const items2 = [channelId.id, waitForClose];
  const callback = noop.useCallback(
    asyncGeneratorStep(async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp3;
              channelId = tmp7;
              closure_128_0 = undefined;
              if (tmp30.current) {
                c5 = 3;
              } else {
                tmp30.current = true;
                c3 = 1;
                let tmp29;
                if (waitForClose != null) {
                  tmp29 = waitForClose();
                }
                c4 = 2;
                c5 = 1;
                const obj4 = { value: tmp29, done: false };
                return obj4;
              }
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_129_2.current = false;
            throw tmp30;
          } else if (2 === tmp7) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_2.current = false;
              c5 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              c4 = 3;
              c5 = 1;
              const obj6 = { value: channelId(tmp30[10])(tmp30[9], tmp30.paths), done: false };
              return obj6;
            }
          } else if (3 === tmp7) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_2.current = false;
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              closure_128_0 = value;
              const obj8 = { channelIds: null, source: "channel_context_menu" };
              items = [closure_129_0.id];
              obj8.channelIds = items;
              c4 = 4;
              c5 = 1;
              const obj9 = { value: closure_128_0.addFavoriteChannels(obj8), done: false };
              return obj9;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 !== 2) {
            c3 = 0;
            closure_129_2.current = false;
          }
          c3 = 0;
          closure_129_2.current = false;
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp30) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp30;
          } else {
            c4 = tmp;
          }
        }
      }
    }),
    items2,
  );
  if (isFavoritableChannelResult) {
    isFavoritableChannelResult = stateFromStores1;
  }
  return {
    canFavoriteChannel: isFavoritableChannelResult,
    isChannelInFavorites: stateFromStores,
    isFavoritesGuild: isFavoritesGuildSelected,
    channelId: channelId.id,
    addToFavorites: callback,
  };
}
