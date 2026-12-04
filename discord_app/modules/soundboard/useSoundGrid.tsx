// discord_app/modules/soundboard/useSoundGrid.tsx
import SoundboardTypes from "SoundboardTypes.tsx";
import GuildBoostingUtils from "../../utils/GuildBoostingUtils.tsx";
import useManageResourcePermissions from "../permissions/useManageResourcePermissions.tsx";
import useSoundOrganizer from "useSoundOrganizer.tsx";
import TopSoundboardSoundsActionCreators from "top_sounds/TopSoundboardSoundsActionCreators.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";
import ChannelStore from "../../stores/ChannelStore.tsx";
import GuildStore from "../../stores/GuildStore.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import SoundboardStore from "SoundboardStore.tsx";

const require = globalThis.__r;

require = fn;
function createSoundItems(arg0, fn) {
  let arr = arg0;
  if (null != fn) {
    arr = fn(arg0);
  }
  return arr.map((sound, index) => ({ type: categories(length[10]).SoundboardSoundItemType.SOUND, sound, index }));
}
const SoundboardConstants = fn(6714);
({ DEFAULT_SOUND_GUILD_ID: closure_11, EMPTY_SOUND_LIST: closure_12 } = SoundboardConstants);
const PremiumTypes = fn(1391).PremiumTypes;
const size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/useSoundGrid.tsx");

export default function useSoundGrid(guild_id) {
  _require = guild_id;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.filterOutEmptyCurrentGuild;
  if (flag === undefined) {
    flag = false;
  }
  let favoritableNitroPremiumSounds = obj.favoritableNitroPremiumSounds;
  if (favoritableNitroPremiumSounds === undefined) {
    favoritableNitroPremiumSounds = c12;
  }
  let flag2 = arg2;
  if (arg2 === undefined) {
    flag2 = false;
  }
  let soundOrganizer;
  let sortedGuildIdsForSoundboard;
  let stateFromStores1;
  items = [soundOrganizer];
  const stateFromStores = require("initialize").useStateFromStores(items, () => soundOrganizer.getCurrentUser());
  let obj2 = require("initialize");
  const isPremiumResult = flag(favoritableNitroPremiumSounds[14]).isPremium(stateFromStores, stateFromStores1.TIER_2);
  noop = isPremiumResult;
  let obj3 = flag(favoritableNitroPremiumSounds[14]);
  let items1 = [sortedGuildIdsForSoundboard];
  let tmp3 = flag2(
    require("initialize").useStateFromStoresArray(items1, () => {
      items = [
        sortedGuildIdsForSoundboard.getSounds(),
        sortedGuildIdsForSoundboard.getFavorites(),
        sortedGuildIdsForSoundboard.getFrequentlyUsedSoundIds(),
        sortedGuildIdsForSoundboard.isFetching(),
      ];
      return items;
    }),
    4,
  );
  const allSounds = tmp3[0];
  let guild = tmp5;
  closure_7 = tmp6;
  const isFetching = tmp7;
  let obj4 = require("initialize");
  soundOrganizer = require("useSoundOrganizer").useSoundOrganizer();
  let obj5 = require("useSoundOrganizer");
  sortedGuildIdsForSoundboard = require("useSortedGuildIdsForSoundboard").useSortedGuildIdsForSoundboard(
    guild_id,
    false,
  );
  let obj6 = require("useSortedGuildIdsForSoundboard");
  let items2 = [guild];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(items2, () => {
    items = [];
    const item = sortedGuildIdsForSoundboard.forEach((item) => {
      guild = guild.getGuild(item);
      if (null != guild) {
        items.push(guild);
      }
    });
    return items;
  });
  let obj7 = require("initialize");
  let result = flag(favoritableNitroPremiumSounds[14]).canUseSoundboardEverywhere(stateFromStores);
  c12 = result;
  let obj8 = flag(favoritableNitroPremiumSounds[14]);
  const items3 = [guild];
  stateFromStores1 = require("initialize").useStateFromStores(items3, () => {
    let guild_id;
    if (unlockedCustomSoundCount != null) {
      guild_id = unlockedCustomSoundCount.guild_id;
    }
    return GuildStore.getGuild(guild_id);
  });
  let obj9 = require("initialize");
  const items4 = [closure_7];
  const items5 = [stateFromStores1];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items4,
    () => useManageResourcePermissions.getManageResourcePermissions(stateFromStores1).canCreateExpressions,
    items5,
  );
  const items6 = [tmp3[2], tmp3[1], allSounds, sortedGuildIdsForSoundboard, favoritableNitroPremiumSounds];
  const memo = noop.useMemo(() => {
    items = [];
    items[HermesBuiltin.arraySpread(sortedGuildIdsForSoundboard, 0)] = stateFromStoresArray;
    const items1 = [
      ...items.flatMap((item) => {
        value = allSounds.get(item);
        if (value == null) {
          value = c12;
        }
        return value.map((soundId) => soundId.soundId);
      }),
      ...favoritableNitroPremiumSounds.map((soundId) => soundId.soundId),
    ];
    set = new Set(items1);
    const found = closure_7.filter((item) => {
      const hasItem = set.has(item);
      let hasItem1 = !hasItem;
      if (!hasItem) {
        hasItem1 = set.has(item);
      }
      return hasItem1;
    });
    return found.slice(0, 3);
  }, items6);
  let obj10 = require("initialize");
  const items7 = [isFetching, allSounds, guild];
  const stateFromStores3 = require("initialize").useStateFromStores(items7, () => {
    const voiceChannelId = isFetching.getVoiceChannelId();
    let channel = null;
    if (null != voiceChannelId) {
      channel = first.getChannel(voiceChannelId);
    }
    let guild_id;
    if (channel != null) {
      guild_id = channel.guild_id;
    }
    guild = undefined;
    if (null != guild_id) {
      guild = guild.getGuild(channel.guild_id);
    }
    return guild;
  });
  flag(favoritableNitroPremiumSounds[17])(() => {
    let id;
    if (stateFromStores3 != null) {
      id = stateFromStores3.id;
    }
    const result = TopSoundboardSoundsActionCreators.maybeFetchTopSoundboardSoundsByGuild(id);
  });
  let obj11 = require("initialize");
  const items8 = [sortedGuildIdsForSoundboard];
  const stateFromStoresArray1 = require("initialize").useStateFromStoresArray(items8, () => {
    let id;
    if (stateFromStores3 != null) {
      id = stateFromStores3.id;
    }
    return SoundboardStore.getTopSoundboardSoundIds(id);
  });
  const items9 = [stateFromStoresArray1];
  const memo1 = noop.useMemo(() => stateFromStoresArray1.slice(0, 3), items9);
  const items10 = [
    sortedGuildIdsForSoundboard,
    allSounds,
    tmp3[1],
    false,
    stateFromStores1,
    stateFromStores2,
    flag,
    result,
    stateFromStoresArray,
    flag2,
    tmp3[3],
    isPremiumResult,
    soundOrganizer,
    memo,
    stateFromStores3,
    memo1,
    favoritableNitroPremiumSounds,
  ];
  return noop.useMemo(() => {
    unlockedCustomSoundCount = 0;
    lockedCustomSoundCount = 0;
    items = [];
    if (flag2) {
      value = allSounds.get(closure_2_11);
      if (value == null) {
        value = application_id;
      }
      let obj2 = { key: SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS, categoryInfo: null, items: null };
      const obj4 = { type: SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS };
      obj2.categoryInfo = obj4;
      const sortSoundsOldestToNewestCreationDate3 = useSoundOrganizer.sortSoundsOldestToNewestCreationDate;
      let result = value;
      if (null != sortSoundsOldestToNewestCreationDate3) {
        result = sortSoundsOldestToNewestCreationDate3(value);
      }
      obj2.items = result.map((sound, index) => ({
        type: categories(length[10]).SoundboardSoundItemType.SOUND,
        sound,
        index,
      }));
      items.push(obj2);
      const obj5 = { categories: items, availableSounds: null, isFetching: null, soundCounts: null };
      let value5 = allSounds.get(closure_2_11);
      if (value5 == null) {
        value5 = application_id;
      }
      obj5.availableSounds = value5;
      obj5.isFetching = isFetching;
      obj5.soundCounts = { favoriteSoundCount: 0, unlockedCustomSoundCount: 0, lockedCustomSoundCount: 0 };
      let obj15 = obj5;
    } else {
      if (null != stateFromStores3) {
        let obj = { allSounds, topSoundIds: memo1 };
        (function addTopSoundsSection(items, id, arg2) {
          ({ allSounds, topSoundIds } = arg2);
          const obj = {};
          let items1 = allSounds.get(id.id);
          if (items1 == null) {
            items1 = [];
          }
          for (const item10014 of items1) {
            obj[item10014.soundId] = item10014;
            continue;
          }
          items = [];
          for (const item10022 of topSoundIds) {
            let tmp = obj[item10022];
            if (null != tmp) {
              let arr = items.push(tmp2);
            }
            continue;
          }
          if (0 !== items.length) {
            const obj2 = {
              key: closure_0(6716).SoundboardSoundGridSectionType.TOP_SOUNDS,
              categoryInfo: null,
              items: null,
            };
            const obj3 = { type: closure_0(6716).SoundboardSoundGridSectionType.TOP_SOUNDS, guild: id };
            obj2.categoryInfo = obj3;
            obj2.items = stateFromStores2(items);
            items.push(obj2);
          }
        })(items, tmp, obj);
      }
      const obj6 = {
        sections: items,
        guildIds: sortedGuildIdsForSoundboard,
        allSounds,
        potentialSoundIdsForSection: null,
        sectionType: null,
        sortSoundsFn: null,
        additionalSounds: null,
      };
      const _Array = Array;
      obj6.potentialSoundIdsForSection = Array.from(guild);
      obj6.sectionType = SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES;
      obj6.sortSoundsFn = useSoundOrganizer.sortSoundsOldestToNewestFavoriteDate;
      obj6.additionalSounds = favoritableNitroPremiumSounds;
      (function _addSectionForPotentialSoundIds(sortSoundsFn) {
        ({ sections, guildIds, allSounds: closure_0, potentialSoundIdsForSection } = sortSoundsFn);
        ({ sectionType, additionalSounds } = sortSoundsFn);
        if (additionalSounds === undefined) {
          additionalSounds = closure_1_12;
        }
        items = [];
        items[HermesBuiltin.arraySpread(guildIds, 0)] = stateFromStoresArray;
        const items1 = [];
        items1[
          HermesBuiltin.arraySpread(
            items.map((item) => {
              items = closure_1_0.get(item);
              if (items == null) {
                items = [];
              }
              return items;
            }),
            0,
          )
        ] = additionalSounds;
        for (const item10028 of items1) {
          function _loop(soundId) {
            if (null != potentialSoundIdsForSection.find((item) => item === soundId.soundId)) {
              obj[soundId.soundId] = soundId;
            }
          }
          for (const item10034 of item10028) {
            let _loopResult = _loop(item10034);
            continue;
          }
          continue;
        }
        const items2 = [];
        const iter = potentialSoundIdsForSection[Symbol.iterator]();
        while (iter !== undefined) {
          let tmp5 = obj[iter.next()];
          if (null != tmp5) {
            let arr = items2.push(tmp6);
          }
          continue;
        }
        const arr4 = stateFromStores2(items2, sortSoundsFn.sortSoundsFn);
        if (arr4.length > 0) {
          const obj2 = { key: sectionType, categoryInfo: null, items: null };
          const obj3 = { type: sectionType };
          obj2.categoryInfo = obj3;
          obj2.items = arr4;
          sections.push(obj2);
        }
        obj = {};
      })(obj6);
      if (undefined !== stateFromStores1) {
        let tmp18 = flag;
        let value6 = allSounds.get(stateFromStores1.id);
        if (value6 == null) {
          value6 = [];
        }
        let tmp45Result = value6;
        if (null != soundOrganizer) {
          tmp45Result = soundOrganizer(value6);
        }
        const mapped = tmp45Result.map((sound, index) => ({
          type: categories(length[10]).SoundboardSoundItemType.SOUND,
          sound,
          index,
        }));
        const tmp14 = value6.length < GuildBoostingUtils.getMaxSoundboardSlots(stateFromStores1) && stateFromStores2;
        let tmp16 = !tmp14;
        if (!tmp14) {
          tmp16 = !tmp15;
        }
        if (!tmp16) {
          tmp16 = tmp18;
        }
        if (!tmp16) {
          const obj7 = { type: SoundboardTypes.SoundboardSoundItemType.ADD_SOUND, guild: stateFromStores1 };
          mapped.push(obj7);
        }
        if (tmp18) {
          tmp18 = tmp15;
        }
        if (!tmp18) {
          const obj8 = { categoryInfo: null, key: null, items: null };
          const obj9 = {
            type: SoundboardTypes.SoundboardSoundGridSectionType.GUILD,
            guild: stateFromStores1,
            isNitroLocked: false,
          };
          obj8.categoryInfo = obj9;
          obj8.key = stateFromStores1.id;
          obj8.items = mapped;
          items.push(obj8);
        }
        let tmp9Result = GuildBoostingUtils;
      }
      if (!c12) {
        let value7 = allSounds.get(closure_2_11);
        if (value7 == null) {
          value7 = application_id;
        }
        const obj10 = { key: SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS, categoryInfo: null, items: null };
        const obj11 = { type: SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS };
        obj10.categoryInfo = obj11;
        const sortSoundsOldestToNewestCreationDate = useSoundOrganizer.sortSoundsOldestToNewestCreationDate;
        let result1 = value7;
        if (null != sortSoundsOldestToNewestCreationDate) {
          result1 = sortSoundsOldestToNewestCreationDate(value7);
        }
        obj10.items = result1.map((sound, index) => ({
          type: categories(length[10]).SoundboardSoundItemType.SOUND,
          sound,
          index,
        }));
        items.push(obj10);
      }
      const obj12 = {
        sections: items,
        guilds: stateFromStoresArray,
        currentGuildId: null,
        allSounds: null,
        hasNitro: null,
        sortSoundsFn: null,
      };
      let id;
      if (stateFromStores1 != null) {
        id = stateFromStores1.id;
      }
      obj12.currentGuildId = id;
      obj12.allSounds = allSounds;
      obj12.hasNitro = hasNitro;
      obj12.sortSoundsFn = soundOrganizer;
      (function addGuildsSections(arg0) {
        ({ sections, guilds, allSounds } = arg0);
        ({ currentGuildId, hasNitro, sortSoundsFn } = arg0);
        const iter = guilds[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp2 = nextResult;
          if (nextResult.id !== currentGuildId) {
            items = allSounds.get(tmp2.id);
            if (items == null) {
              items = [];
            }
            let tmp9Result = stateFromStores2(items, sortSoundsFn);
            if (tmp9Result.length > 0) {
              let obj = { categoryInfo: null, key: null, items: null };
              let obj2 = {
                type: closure_0(6716).SoundboardSoundGridSectionType.GUILD,
                guild: null,
                isNitroLocked: null,
              };
              obj2.guild = tmp2;
              obj2.isNitroLocked = !hasNitro;
              obj.categoryInfo = obj2;
              obj.key = tmp2.id;
              obj.items = tmp3;
              let arr = sections.push(obj);
            }
          }
          continue;
        }
      })(obj12);
      if (c12) {
        let value8 = allSounds.get(closure_2_11);
        if (value8 == null) {
          value8 = application_id;
        }
        const obj13 = { key: SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS, categoryInfo: null, items: null };
        const obj14 = { type: SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS };
        obj13.categoryInfo = obj14;
        const sortSoundsOldestToNewestCreationDate2 = useSoundOrganizer.sortSoundsOldestToNewestCreationDate;
        let result2 = value8;
        if (null != sortSoundsOldestToNewestCreationDate2) {
          result2 = sortSoundsOldestToNewestCreationDate2(value8);
        }
        obj13.items = result2.map((sound, index) => ({
          type: categories(length[10]).SoundboardSoundItemType.SOUND,
          sound,
          index,
        }));
        items.push(obj13);
      }
      const item = items.forEach((categoryInfo) => {
        if (
          categoryInfo.categoryInfo.type ===
          closure_0(favoritableNitroPremiumSounds[10]).SoundboardSoundGridSectionType.GUILD
        ) {
          if (categoryInfo.categoryInfo.isNitroLocked) {
            closure_1 = closure_1 + categoryInfo.items.length;
          } else {
            closure_0 = closure_0 + categoryInfo.items.length;
          }
        }
      });
      obj15 = { categories: items, availableSounds: null, isFetching: null, soundCounts: null };
      const _Array2 = Array;
      obj15.availableSounds = Array.from(allSounds.values()).flat();
      obj15.isFetching = isFetching;
      const obj17 = { favoriteSoundCount: guild.size, unlockedCustomSoundCount, lockedCustomSoundCount };
      obj15.soundCounts = obj17;
      const arr6 = Array.from(allSounds.values());
    }
    return obj15;
  }, items10);
}
export function addNitroPremiumSoundsSection(arr, arr2, arg2) {
  if (0 === arr2.length) {
    return arr;
  } else {
    const obj = { key: SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM, categoryInfo: null, items: null };
    const obj2 = { type: SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM, isNitroLocked: !arg2 };
    obj.categoryInfo = obj2;
    obj.items = arr2.map((sound, index) => ({
      type: categories(length[10]).SoundboardSoundItemType.SOUND,
      sound,
      index,
    }));
    const SoundboardSoundGridSectionType = SoundboardTypes.SoundboardSoundGridSectionType;
    if (arg2) {
      let DEFAULTS = SoundboardSoundGridSectionType.FREQUENTLY_USED;
      let found = arr.find((categoryInfo) => categoryInfo.categoryInfo.type === DEFAULTS);
      if (found == null) {
        DEFAULTS = SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES;
        found = arr.find((categoryInfo) => categoryInfo.categoryInfo.type === DEFAULTS);
      }
      let found1 = found;
    } else {
      DEFAULTS = SoundboardSoundGridSectionType.DEFAULTS;
      found1 = arr.find((categoryInfo) => categoryInfo.categoryInfo.type === DEFAULTS);
    }
    if (null == found1) {
      let tmp10 = arr;
      if (arg2) {
        items = [obj];
        HermesBuiltin.arraySpread(arr, 1);
        tmp10 = items;
      }
      return tmp10;
    } else {
      const sum = arr.indexOf(found1) + 1;
      const items1 = [];
      const arraySpreadResult3 = HermesBuiltin.arraySpread(arr.slice(0, sum), 0);
      items1[arraySpreadResult3] = obj;
      HermesBuiltin.arraySpread(arr.slice(sum), arraySpreadResult3 + 1);
      return items1;
    }
  }
}
export function useSearchCategories(categories, arg1, arg2) {
  closure_0 = categories;
  closure_1 = arg1;
  items = [categories, arg2.length, arg1];
  return noop.useMemo(() => {
    if (length.length > 0) {
      const obj = { key: SoundboardTypes.SoundboardSoundGridSectionType.SEARCH, categoryInfo: null, items: null };
      const obj2 = { type: SoundboardTypes.SoundboardSoundGridSectionType.SEARCH };
      obj.categoryInfo = obj2;
      obj.items = closure_1.map((sound, index) => ({
        type: categories(length[10]).SoundboardSoundItemType.SOUND,
        sound,
        index,
      }));
      items = [obj];
      let tmp = items;
    } else {
      tmp = closure_0;
    }
    return tmp;
  }, items);
}
