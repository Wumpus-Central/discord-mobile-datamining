// discord_app/modules/user_profile/hooks/useUserProfileMutuals.tsx
import apply from "../../../../_runtime/00012_apply.js";
import usePrevValueDefault from "../../../../discord_common/js/shared/hooks/usePrevValue.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import UserAffinitiesV2Store from "../../user_affinities/UserAffinitiesV2Store.tsx";
import SortedGuildStore from "../../../stores/SortedGuildStore.tsx";
import UserProfileStore from "../UserProfileStore.tsx";

const require = globalThis.__r;

require = fn;
const useMemo = fn(19).useMemo;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/hooks/useUserProfileMutuals.tsx");

export default function useUserProfileMutuals(arg0) {
  _require = arg0;
  items = [UserProfileStore];
  let tmp = stateFromStores(
    require("initialize").useStateFromStoresArray(items, () => {
      items = [
        UserProfileStore.getMutualFriendsCount(user.id),
        UserProfileStore.getMutualFriends(user.id),
        UserProfileStore.getMutualGuilds(user.id),
        UserProfileStore.isFetchingProfile(user.id),
        UserProfileStore.isFetchingFriends(user.id),
      ];
      return items;
    }),
    5,
  );
  [tmp2, tmp3] = tmp;
  importDefault = tmp3;
  dependencyMap = tmp4;
  let obj = require("initialize");
  const items1 = [UserAffinitiesV2Store];
  stateFromStores = require("initialize").useStateFromStores(items1, () => userAffinitiesMap.getUserAffinitiesMap());
  const obj2 = require("initialize");
  const items2 = [SortedGuildStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items2, () =>
    flattenedGuildIds.getFlattenedGuildIds(),
  );
  const items3 = [tmp3, stateFromStores];
  let tmp7 = stateFromStores1(() => {
    let tmp = tmp3;
    if (null != tmp3) {
      closure_0 = stateFromStores;
      let sortByResult = tmp3;
      if (tmp3.length >= 2) {
        sortByResult = apply.sortBy(tmp3, (user) => {
          value = closure_0.get(user.user.id);
          let num;
          if (value != null) {
            num = value.communicationProbability;
          }
          if (num == null) {
            num = -1;
          }
          return -1 * num;
        });
      }
      tmp = sortByResult;
    }
    return tmp;
  }, items3);
  const items4 = [tmp[2], stateFromStores1];
  let tmp8 = stateFromStores1(() => {
    let tmp = length;
    if (null != length) {
      let sortByResult = length;
      if (length.length >= 2) {
        const _Object = Object;
        closure_1 = Object.fromEntries(
          stateFromStores1.map((item, index) => {
            items = [item, index];
            return items;
          }),
        );
        sortByResult = apply.sortBy(length, (arg0) => {
          length = closure_1[arg0.guild.id];
          if (length == null) {
            length = length.length;
          }
          return length;
        });
      }
      tmp = sortByResult;
    }
    return tmp;
  }, items4);
  const obj3 = require("initialize");
  const tmp9 = usePrevValueDefault(tmp2);
  const tmp10 = usePrevValueDefault(tmp7);
  const obj4 = {
    mutualFriendsCount: tmp2,
    mutualFriends: null,
    mutualGuilds: null,
    isFetching: null,
    isFetchingFriends: null,
  };
  if (tmp7 == null) {
    tmp7 = tmp10;
  }
  obj4.mutualFriends = tmp7;
  if (tmp8 == null) {
    tmp8 = tmp11;
  }
  obj4.mutualGuilds = tmp8;
  obj4.isFetching = tmp[3];
  obj4.isFetchingFriends = tmp[4];
  return obj4;
}
export function sortMutualFriends(items, userAffinitiesMap) {
  closure_0 = userAffinitiesMap;
  let sortByResult = items;
  if (items.length >= 2) {
    sortByResult = apply.sortBy(items, (user) => {
      value = closure_0.get(user.user.id);
      let num;
      if (value != null) {
        num = value.communicationProbability;
      }
      if (num == null) {
        num = -1;
      }
      return -1 * num;
    });
  }
  return sortByResult;
}
export function sortMutualGuilds(mutualGuilds, flattenedGuildIds) {
  closure_0 = flattenedGuildIds;
  if (mutualGuilds.length < 2) {
    return mutualGuilds;
  } else {
    const _Object = Object;
    closure_1 = Object.fromEntries(
      flattenedGuildIds.map((item, index) => {
        items = [item, index];
        return items;
      }),
    );
    return apply.sortBy(mutualGuilds, (arg0) => {
      length = closure_1[arg0.guild.id];
      if (length == null) {
        length = length.length;
      }
      return length;
    });
  }
}
