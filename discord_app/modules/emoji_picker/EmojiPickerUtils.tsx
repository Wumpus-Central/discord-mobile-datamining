// discord_app/modules/emoji_picker/EmojiPickerUtils.tsx
import DurationsDefault from "../../utils/Durations.tsx";
import util from "../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import v1 from "../../../_runtime/01273_v1.js";
import UnicodeEmojisDefault from "../emojis/UnicodeEmojis.tsx";
import EmojiUtilsDefault from "../../utils/EmojiUtils.tsx";
import AppAnalyticsUtilsDefault from "../app_analytics/AppAnalyticsUtils.tsx";
import ExpressionPickerSession from "../expression_picker/ExpressionPickerSession.tsx";
import ExpressionPickerGridStores from "../expression_picker/ExpressionPickerGridStores.tsx";
import noop from "../../../_runtime/metro/00019__.js";
import EmojiStore from "../emojis/EmojiStore.tsx";
import GuildStore from "../../stores/GuildStore.tsx";
import SortedGuildStore from "../../stores/SortedGuildStore.tsx";
import UserStore from "../../stores/UserStore.tsx";

const require = globalThis.__r;

require = fn;
const EmojiPickerConstants = fn(6284);
({ EmojiCategories: closure_8, EmojiCategoryTypes: closure_9, EmojiSubCategory: closure_10 } = EmojiPickerConstants);
const Constants = fn(1071);
({
  AnalyticEvents: closure_11,
  AnalyticsPages: closure_12,
  AnalyticsSections: map1,
  AutoCompleteResultTypes: closure_14,
  SearchTypes: closure_15,
} = Constants);
const EmojiConstants = fn(1395);
({
  isExternalEmojiAllowedForIntention: closure_16,
  EmojiDisabledReasons: closure_17,
  EmojiIntention: closure_18,
} = EmojiConstants);
const ExpressionPickerViewType = fn(1230).ExpressionPickerViewType;
const PremiumUpsellTypes = fn(1394).PremiumUpsellTypes;
const re21 = /-/g;
const apply = fn(12);
const size = fn(2);
let result = size.fileFinishedImporting("modules/emoji_picker/EmojiPickerUtils.tsx");

export function initializeSearch(intention) {
  intention = intention.intention;
  const replaced = v1.v4().replace(re21, "");
  const EmojiPickerStore = ExpressionPickerGridStores.EmojiPickerStore;
  EmojiPickerStore.setAnalyticsId(replaced);
  const str = v1.v4();
  const obj3 = {};
  const obj2 = AppAnalyticsUtilsDefault;
  const merged = Object.assign(ExpressionPickerSession.getSearchSessionPayload());
  if (constants8.REACTION === intention) {
    let EMOJI = constants7.EMOJI_REACTION;
  } else if (tmp4.AUTO_SUGGESTION === intention) {
    EMOJI = constants7.EMOJI_AUTO_SUGGESTION;
  } else {
    EMOJI = constants7.EMOJI;
  }
  obj3.search_type = EMOJI;
  obj3.load_id = replaced;
  obj3.location = intention.location;
  obj2.trackWithMetadata(constants4.SEARCH_OPENED, obj3);
}
export function useEmojiCategories(CHAT, channel, arg2) {
  _require = CHAT;
  importDefault = channel;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let guildId = obj.guildId;
  if (guildId === undefined) {
    let guildId1;
    if (channel != null) {
      guildId1 = channel.getGuildId();
    }
    guildId = guildId1;
  }
  let flag = obj.bypassPremiumEmojiEntitlement;
  if (flag === undefined) {
    flag = false;
  }
  const suggestedEmojis = obj.suggestedEmojis;
  const result = require("TopEmojisUtils").maybeFetchTopEmojisByGuild(guildId);
  const tmp4 = closure_16(CHAT);
  closure_5 = tmp4;
  closure_129_0 = guildId;
  const effect = flag.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  const obj2 = require("TopEmojisUtils");
  items = [suggestedEmojis];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(items, () => {
    const disambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext(closure_0);
    return disambiguatedEmojiContext.getFrequentlyUsedEmojisWithoutFetchingLatest();
  });
  closure_130_0 = guildId;
  const effect1 = flag.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  let obj3 = require("initialize");
  let items1 = [suggestedEmojis];
  const stateFromStoresArray1 = require("initialize").useStateFromStoresArray(items1, () => {
    const disambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext(closure_0);
    return disambiguatedEmojiContext.getFrequentlyUsedReactionEmojisWithoutFetchingLatest();
  });
  closure_131_0 = guildId;
  const effect2 = flag.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  let obj4 = require("initialize");
  const items2 = [suggestedEmojis];
  const stateFromStoresArray2 = require("initialize").useStateFromStoresArray(
    items2,
    () => EmojiStore.getDisambiguatedEmojiContext(closure_0).favoriteEmojisWithoutFetchingLatest,
  );
  const obj5 = require("initialize");
  ({ topEmojis, newlyAddedEmojis } = require("useTopAndNewlyAddedEmojis")(guildId, CHAT));
  const allEmojis = require("useEmojiHotrail")({ topEmojis, newlyAddedEmojis }).allEmojis;
  const tmp11 = require("useTopAndNewlyAddedEmojis")(guildId, CHAT);
  const items3 = [suggestedEmojis];
  const items4 = [guildId];
  const stateFromStores = require("initialize").useStateFromStores(
    items3,
    () => EmojiStore.getDisambiguatedEmojiContext(guildId),
    items4,
  );
  let obj6 = require("initialize");
  const items5 = [closure_5];
  const stateFromStores1 = require("initialize").useStateFromStores(items5, () => {
    const guild = GuildStore.getGuild(guildId);
    let name;
    if (guild != null) {
      name = guild.name;
    }
    return name;
  });
  let obj7 = require("initialize");
  const items6 = [stateFromStoresArray1];
  const stateFromStores2 = require("initialize").useStateFromStores(items6, () =>
    stateFromStoresArray1.getCurrentUser(),
  );
  const obj8 = require("initialize");
  const isPremiumResult = require("PremiumTypeUtils").isPremium(stateFromStores2);
  c12 = isPremiumResult;
  const items7 = [
    stateFromStores,
    channel,
    guildId,
    CHAT,
    isPremiumResult,
    allEmojis,
    stateFromStores1,
    stateFromStoresArray1,
    stateFromStoresArray,
    stateFromStoresArray2,
    tmp4,
    flag,
  ];
  const memo = flag.useMemo(() => {
    function getEmojiUnavailableReasons(categoryEmojis) {
      return channel(guildId[19]).getEmojiUnavailableReasons({
        categoryEmojis,
        channel,
        guildId: getEmojiUnavailableReasons,
        intention,
        bypassPremiumEmojiEntitlement,
      });
    }
    const intention = stateFromStores.getGroupedCustomEmoji();
    channel = [];
    (function addCustomEmojiCategory(flattenedGuildIds, GUILD) {
      const iter = flattenedGuildIds[Symbol.iterator]();
      while (iter !== undefined) {
        let guild;
        if (GUILD === constants2.GUILD) {
          guild = GuildStore.getGuild(tmp2);
        }
        if (null != guild) {
          value = intention.get(guild.id);
          let arr = value;
          if (null != value) {
            if (0 !== arr.length) {
              let tmp32 = getEmojiUnavailableReasons(arr);
              ({ emojisDisabled, emojisPremiumLockedCount } = tmp32);
              if (0 !== tmp32.emojisUnfiltered.length) {
                let hiddenEmojiIds = EmojiStore.getHiddenEmojiIds(guild.id);
                let tmp16 = null;
                if (GUILD === constants2.GUILD) {
                  let obj = {
                    type: constants2.GUILD,
                    guild: null,
                    isNitroLocked: null,
                    emojis: null,
                    emojisDisabled: null,
                    emojisHidden: null,
                  };
                  obj.guild = guild;
                  let tmp10 = !c12;
                  if (!c12) {
                    tmp10 = tmp33;
                  }
                  if (tmp10) {
                    tmp10 = emojisPremiumLockedCount === arr.length;
                  }
                  obj.isNitroLocked = tmp10;
                  obj.emojis = arr;
                  obj.emojisDisabled = emojisDisabled;
                  obj.emojisHidden = hiddenEmojiIds;
                  tmp16 = obj;
                }
                if (null != tmp16) {
                  if (guild.id === guildId) {
                    let arr3 = channel.unshift(tmp16);
                  } else {
                    let arr4 = channel.push(tmp16);
                  }
                }
              }
            }
          }
        }
        continue;
      }
      const nextResult = iter.next();
    })(stateFromStoresArray.getFlattenedGuildIds(), allEmojis.GUILD);
    const categories = suggestedEmojis.categories;
    return categories.reduce((arr, id) => {
      if (id === constants.TOP_GUILD_EMOJI) {
        const obj3 = { categoryEmojis: allEmojis, channel, guildId, intention, bypassPremiumEmojiEntitlement: flag };
        const emojiUnavailableReasons = EmojiUtilsDefault.getEmojiUnavailableReasons(obj3);
        const emojisUnfiltered = emojiUnavailableReasons.emojisUnfiltered;
        if (null != emojisUnfiltered) {
          if (0 !== emojisUnfiltered.length) {
            const obj4 = {
              type: constants2.TOP_GUILD_EMOJI,
              id,
              name: null,
              isNitroLocked: false,
              emojis: null,
              emojisDisabled: null,
            };
            const intl3 = util.intl;
            const obj6 = { guildName: stateFromStores1 };
            obj4.name = intl3.formatToPlainString(util.t.W6Wi1X, obj6);
            obj4.emojis = emojisUnfiltered;
            obj4.emojisDisabled = tmp49;
            arr.push(obj4);
          }
        }
        return arr;
      } else if (id === constants.RECENT) {
        items = [,];
        ({ REACTION: arr4[0], DEFAULT_REACT_EMOJI: arr4[1] } = constants8);
        const tmp28 = items.includes(intention) ? stateFromStoresArray1 : stateFromStoresArray;
        const obj7 = { categoryEmojis: tmp28, channel, guildId, intention, bypassPremiumEmojiEntitlement: flag };
        const emojiUnavailableReasons1 = EmojiUtilsDefault.getEmojiUnavailableReasons(obj7);
        const emojisUnfiltered1 = emojiUnavailableReasons1.emojisUnfiltered;
        if (null != emojisUnfiltered1) {
          if (0 !== emojisUnfiltered1.length) {
            const obj9 = {
              type: constants2.RECENT,
              id,
              name: null,
              isNitroLocked: false,
              emojis: null,
              emojisDisabled: null,
            };
            const intl2 = util.intl;
            obj9.name = intl2.string(util.t["5TvaSm"]);
            obj9.emojis = emojisUnfiltered1;
            obj9.emojisDisabled = tmp36;
            arr.push(obj9);
          }
        }
        return arr;
      } else if (id === constants.FAVORITES) {
        const obj10 = {
          categoryEmojis: stateFromStoresArray2,
          channel,
          guildId,
          intention,
          bypassPremiumEmojiEntitlement: flag,
        };
        const emojiUnavailableReasons2 = EmojiUtilsDefault.getEmojiUnavailableReasons(obj10);
        const emojisUnfiltered2 = emojiUnavailableReasons2.emojisUnfiltered;
        if (null != emojisUnfiltered2) {
          if (0 !== emojisUnfiltered2.length) {
            const obj11 = {
              type: constants2.FAVORITES,
              id,
              name: null,
              isNitroLocked: false,
              emojis: null,
              emojisDisabled: null,
            };
            const intl = util.intl;
            obj11.name = intl.string(util.t.y3LQCG);
            obj11.emojis = emojisUnfiltered2;
            obj11.emojisDisabled = tmp21;
            arr.push(obj11);
          }
        }
        return arr;
      } else if (id === constants.CUSTOM) {
        let found = channel;
        if (!closure_5) {
          found = channel.filter((type) => {
            if (type.type === constants.GUILD) {
              flag = type.guild.id === getEmojiUnavailableReasons;
            } else {
              type = type.type;
              flag = false;
            }
            return flag;
          });
        }
        const push = arr.push;
        const items1 = [];
        HermesBuiltin.arraySpread(found, 0);
        HermesBuiltin.apply(items1, arr);
      } else {
        const obj = { type: constants2.UNICODE, id, name: id, isNitroLocked: false };
        arr.push(obj);
      }
      return arr;
    }, []);
  }, items7);
  const items8 = [CHAT, suggestedEmojis];
  const memo1 = flag.useMemo(() => {
    if (closure_0 === constants8.CHAT) {
      if (null != suggestedEmojis) {
        ({ unlocked, locked } = suggestedEmojis);
        if (0 === unlocked.length) {
          if (0 === locked.length) {
            return null;
          }
        }
        const _Set = Set;
        set = new Set();
        for (const item10015 of locked) {
          if (null != item10015.id) {
            let addResult = set.add(tmp7.id);
          }
          continue;
        }
        const obj = {
          type: constants2.SUGGESTED,
          id: constants.SUGGESTED,
          name: null,
          isNitroLocked: false,
          emojis: null,
          emojisDisabled: null,
        };
        const intl = util.intl;
        obj.name = intl.string(util.t.YUcvdQ);
        items = [];
        HermesBuiltin.arraySpread(locked, HermesBuiltin.arraySpread(unlocked, 0));
        obj.emojis = items;
        obj.emojisDisabled = set;
        return obj;
      }
    }
    return null;
  }, items8);
  let tmp18 = memo;
  if (null != memo1) {
    const items9 = [memo1];
    HermesBuiltin.arraySpread(memo, 1);
    tmp18 = items9;
  }
  return tmp18;
}
export function getUnicodeEmojiCategories() {
  const categories = UnicodeEmojisDefault.getCategories();
  return categories.map((id) => ({ type: constants.UNICODE, id, name: id, isNitroLocked: false }));
}
export function trackPremiumSettingsPaneOpened(getGuildId) {
  let guildId;
  if (getGuildId != null) {
    guildId = getGuildId.getGuildId();
  }
  const obj2 = {
    location_page: null != guildId ? application_id.GUILD_CHANNEL : application_id.DM_CHANNEL,
    location_section: null,
  };
  if (null != getGuildId) {
    let CUSTOM_STATUS_MODAL = constants5.EMOJI_PICKER_POPOUT;
  } else {
    CUSTOM_STATUS_MODAL = constants5.CUSTOM_STATUS_MODAL;
  }
  obj2.location_section = CUSTOM_STATUS_MODAL;
  AnalyticsUtilsDefault.track(constants4.PREMIUM_PROMOTION_OPENED, obj2);
  const tmp2 = null != guildId;
}
export function trackEmojiSearchStart(location, arg1) {
  const result = ExpressionPickerSession.recordExpressionPickerSearch();
  const obj3 = {};
  const obj2 = AppAnalyticsUtilsDefault;
  const merged = Object.assign(ExpressionPickerSession.getSearchSessionPayload());
  if (constants8.REACTION === arg1) {
    let EMOJI = constants7.EMOJI_REACTION;
  } else if (tmp5.AUTO_SUGGESTION === arg1) {
    EMOJI = constants7.EMOJI_AUTO_SUGGESTION;
  } else {
    EMOJI = constants7.EMOJI;
  }
  obj3.search_type = EMOJI;
  obj3.location = location;
  const EmojiPickerStore = ExpressionPickerGridStores.EmojiPickerStore;
  const analyticsId = EmojiPickerStore.getAnalyticsId();
  if (null != analyticsId) {
    if ("" !== analyticsId) {
      const obj5 = { load_id: analyticsId };
      let obj6 = obj5;
    }
    const merged1 = Object.assign(obj6);
    obj2.trackWithMetadata(constants4.SEARCH_STARTED, obj3);
  }
  obj6 = {};
}
export function trackEmojiSearchResultsViewed(arg0) {
  ({ intention, loadId } = arg0);
  ({ totalResults, numEmojiLocked, location: _location, searchQuery } = arg0);
  const obj2 = {};
  const obj = AppAnalyticsUtilsDefault;
  const merged = Object.assign(ExpressionPickerSession.getSearchSessionPayload());
  if (constants8.REACTION === intention) {
    let EMOJI = constants7.EMOJI_REACTION;
  } else if (tmp2.AUTO_SUGGESTION === intention) {
    EMOJI = constants7.EMOJI_AUTO_SUGGESTION;
  } else {
    EMOJI = constants7.EMOJI;
  }
  obj2.search_type = EMOJI;
  obj2.total_results = totalResults;
  obj2.num_results_locked = numEmojiLocked;
  obj2.query = searchQuery;
  obj2.location = _location;
  if (null != loadId) {
    if ("" !== loadId) {
      const obj4 = { load_id: loadId };
      let obj5 = obj4;
    }
    const merged1 = Object.assign(obj5);
    obj.trackWithMetadata(constants4.SEARCH_RESULT_VIEWED, obj2);
  }
  obj5 = {};
}
export function trackEmojiSearchSelect(tmp2Result2) {
  ({ emoji, emojiSuggestions, intention } = tmp2Result2);
  ({ searchQuery, isLocked, location: _location, index, messageId } = tmp2Result2);
  const result = ExpressionPickerSession.recordExpressionPickerSelection();
  let name = emoji.uniqueName;
  if (name == null) {
    name = emoji.name;
  }
  if (constants8.REACTION === intention) {
    let EMOJI = constants7.EMOJI_REACTION;
  } else if (tmp4.AUTO_SUGGESTION === intention) {
    EMOJI = constants7.EMOJI_AUTO_SUGGESTION;
  } else {
    EMOJI = constants7.EMOJI;
  }
  const obj4 = {};
  const obj2 = AppAnalyticsUtilsDefault;
  const merged = Object.assign(ExpressionPickerSession.getSearchResultSelectedPayload());
  obj4.search_type = EMOJI;
  obj4.location = _location;
  ({ guildId: obj3.expression_guild_id, id: obj3.emoji_id } = emoji);
  obj4.emoji_name = name;
  obj4.is_custom = null != emoji.id;
  obj4.is_animated = emoji.animated;
  obj4.is_locked = isLocked;
  obj4.query = searchQuery;
  obj4.index_num = index;
  let loadId;
  if (emojiSuggestions != null) {
    loadId = emojiSuggestions.loadId;
  }
  if (loadId == null) {
    const EmojiPickerStore = ExpressionPickerGridStores.EmojiPickerStore;
    loadId = EmojiPickerStore.getAnalyticsId();
  }
  if (null != loadId) {
    if ("" !== loadId) {
      const obj5 = { load_id: loadId };
      let obj6 = obj5;
    }
    const merged1 = Object.assign(obj6);
    let length;
    if (emojiSuggestions != null) {
      const results = emojiSuggestions.results;
      if (results != null) {
        length = results.length;
      }
    }
    obj4.total_results = length;
    let found;
    if (emojiSuggestions != null) {
      const results1 = emojiSuggestions.results;
      if (results1 != null) {
        const mapped = results1.map((emoji) => emoji.emoji.id);
        found = mapped.filter((item) => null != item);
      }
    }
    obj4.emoji_suggestion_ids = found;
    obj4.message_id = messageId;
    obj2.trackWithMetadata(constants4.SEARCH_RESULT_SELECTED, obj4);
  }
  obj6 = {};
  const tmpResult = ExpressionPickerSession;
}
export function trackEmojiSearchEmpty(arg0) {
  ({ intention, loadId } = arg0);
  ({ location: _location, searchQuery } = arg0);
  const obj2 = {};
  const obj = AppAnalyticsUtilsDefault;
  const merged = Object.assign(ExpressionPickerSession.getSearchSessionPayload());
  if (constants8.REACTION === intention) {
    let EMOJI = constants7.EMOJI_REACTION;
  } else if (tmp2.AUTO_SUGGESTION === intention) {
    EMOJI = constants7.EMOJI_AUTO_SUGGESTION;
  } else {
    EMOJI = constants7.EMOJI;
  }
  obj2.search_type = EMOJI;
  obj2.query = searchQuery;
  obj2.location = _location;
  if (null != loadId) {
    if ("" !== loadId) {
      const obj4 = { load_id: loadId };
      let obj5 = obj4;
    }
    const merged1 = Object.assign(obj5);
    obj.trackWithMetadata(constants4.SEARCH_RESULT_EMPTY, obj2);
  }
  obj5 = {};
}
export function trackEmojiFocus(arg0) {
  ({ emoji, subCategory } = arg0);
  ({ position, newlyAddedHighlight } = arg0);
  let str;
  if (subCategory != null) {
    str = subCategory.toString();
  }
  AppAnalyticsUtilsDefault.trackWithMetadata(constants4.EXPRESSION_PICKER_EXPRESSION_FOCUS, {
    expression_section: str,
    newly_added_highlight: newlyAddedHighlight,
    emoji_id: emoji.id,
    emoji_name: emoji.name,
    emoji_animated: emoji.animated,
    emoji_position: position,
  });
}
export function trackEmojiSelect(arg0) {
  ({ emoji, pickerIntention, subCategory } = arg0);
  ({ location: _location, category } = arg0);
  if (subCategory === undefined) {
    subCategory = constants3.NONE;
  }
  ({ isBurstReaction, lockedReason } = arg0);
  ({ position, newlyAddedHighlight, messageId, visibleRowIndex } = arg0);
  const result = ExpressionPickerSession.recordExpressionPickerSelection();
  if (constants8.REACTION !== pickerIntention) {
    if (tmp4.STATUS === pickerIntention) {
      let EMOJI_PICKER_EMOJI_CLICKED = PremiumUpsellTypes.EMOJI_PICKER_STATUS_EMOJI_CLICKED;
    } else {
      EMOJI_PICKER_EMOJI_CLICKED = PremiumUpsellTypes.EMOJI_PICKER_EMOJI_CLICKED;
    }
    let name = emoji.uniqueName;
    if (name == null) {
      name = emoji.name;
    }
    if (null != lockedReason) {
      let EXPRESSION_PICKER_EXPRESSION_SELECTED = constants4.EXPRESSION_PICKER_LOCKED_EXPRESSION_SELECTED;
    } else {
      EXPRESSION_PICKER_EXPRESSION_SELECTED = constants4.EXPRESSION_PICKER_EXPRESSION_SELECTED;
    }
    const obj3 = {
      type: EMOJI_PICKER_EMOJI_CLICKED,
      location: _location,
      expression_id: emoji.id,
      expression_name: name,
      expression_guild_id: emoji.guildId,
      is_custom: null != emoji.id,
      is_animated: emoji.animated,
      expression_picker_section: category,
      expression_section: null,
      emoji_position: null,
      newly_added_highlight: null,
      is_burst: null,
      message_id: null,
    };
    let str;
    if (subCategory != null) {
      str = subCategory.toString();
    }
    obj3.expression_section = str;
    obj3.emoji_position = position;
    obj3.newly_added_highlight = newlyAddedHighlight;
    obj3.is_burst = isBurstReaction;
    obj3.message_id = messageId;
    let tmp14 = null != lockedReason;
    if (tmp14) {
      const obj4 = { locked_reason: closure_1_17[lockedReason], visible_row_index: visibleRowIndex };
      tmp14 = obj4;
    }
    const merged = Object.assign(tmp14);
    AppAnalyticsUtilsDefault.trackWithMetadata(EXPRESSION_PICKER_EXPRESSION_SELECTED, obj3);
  }
}
export function trackEmojiFavorited(emoji) {
  emoji = emoji.emoji;
  let name = emoji.uniqueName;
  if (name == null) {
    name = emoji.name;
  }
  AppAnalyticsUtilsDefault.trackWithMetadata(constants4.EXPRESSION_FAVORITED, {
    location: emoji.location,
    expression_type: ExpressionPickerViewType.EMOJI,
    expression_id: emoji.id,
    expression_name: name,
    expression_guild_id: emoji.guildId,
    is_custom: null != emoji.id,
    is_animated: emoji.animated,
  });
}
export const throttledTrackEmojiAutoSuggestDisplayed = apply.throttle(
  (emojiSuggestions) => {
    emojiSuggestions = emojiSuggestions.emojiSuggestions;
    const obj2 = {
      suggestion_type: constants6.EMOJI,
      suggestion_quantity: emojiSuggestions.results.length,
      custom_quantity: null,
      load_id: emojiSuggestions.loadId,
      location: emojiSuggestions.analyticsLocation,
    };
    const results = emojiSuggestions.results;
    obj2.custom_quantity = results.filter((emoji) => null != emoji.emoji.id).length;
    AppAnalyticsUtilsDefault.trackWithMetadata(constants4.AUTO_SUGGEST_DISPLAYED, obj2);
  },
  DurationsDefault.Millis.HALF_SECOND,
  { leading: false, trailing: true },
);
export function getAriaIdForEmojiCategory(type, name) {
  if (type.type === constants2.GUILD) {
    let str = "";
    if (null != name) {
      str = name.name;
    }
    let id = str;
  } else {
    id = type.id;
  }
  return id;
}
export function getStringForEmojiCategory(PREMIUM_UPSELL, guildName) {
  if (constants.TOP_GUILD_EMOJI === PREMIUM_UPSELL) {
    const intl12 = util.intl;
    const obj = { guildName };
    return intl12.formatToPlainString(util.t.W6Wi1X, obj);
  } else if (constants.RECENT === PREMIUM_UPSELL) {
    const intl11 = util.intl;
    return intl11.string(util.t["5TvaSm"]);
  } else if (constants.FAVORITES === PREMIUM_UPSELL) {
    const intl10 = util.intl;
    return intl10.string(util.t.y3LQCG);
  } else if (constants.ACTIVITY === PREMIUM_UPSELL) {
    const intl9 = util.intl;
    return intl9.string(util.t.O783tR);
  } else if (constants.FLAGS === PREMIUM_UPSELL) {
    const intl8 = util.intl;
    return intl8.string(util.t.vvaizu);
  } else if (constants.FOOD === PREMIUM_UPSELL) {
    const intl7 = util.intl;
    return intl7.string(util.t.ldm9aY);
  } else if (constants.NATURE === PREMIUM_UPSELL) {
    const intl6 = util.intl;
    return intl6.string(util.t.egIBDH);
  } else if (constants.OBJECTS === PREMIUM_UPSELL) {
    const intl5 = util.intl;
    return intl5.string(util.t.gWm7Mk);
  } else if (constants.PEOPLE === PREMIUM_UPSELL) {
    const intl4 = util.intl;
    return intl4.string(util.t.GX594D);
  } else if (constants.SYMBOLS === PREMIUM_UPSELL) {
    const intl3 = util.intl;
    return intl3.string(util.t.QXMYAb);
  } else if (constants.TRAVEL === PREMIUM_UPSELL) {
    const intl2 = util.intl;
    return intl2.string(util.t.w33hIP);
  } else if (constants.PREMIUM_UPSELL === PREMIUM_UPSELL) {
    const intl = util.intl;
    return intl.string(util.t.pAF6xE);
  } else {
    let tmp3 = guildName;
    if (guildName == null) {
      tmp3 = PREMIUM_UPSELL;
    }
    return tmp3;
  }
}
export function useEmojiSearchResults(arg0, channel, intention) {
  _require = arg0;
  dependencyMap = intention;
  let obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  let flag = obj.showOnlyUnicode;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = obj.bypassPremiumEmojiEntitlement;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const effect = flag.useEffect(() => {
    const FrecencyUserSettingsActionCreators = closure_0(intention[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  const tmp2 = closure_16(intention);
  const includeExternalGuilds = tmp2;
  items = [flag2];
  const items1 = [arg0, channel, intention, tmp2, flag, flag2];
  return require("initialize").useStateFromStores(
    items,
    () => {
      const replaced = closure_0.replace(/^:/, "").replace(/:$/, "");
      let result = null;
      if ("" !== replaced) {
        const obj = {
          channel,
          query: replaced,
          count: 0,
          intention,
          includeExternalGuilds,
          showOnlyUnicode: flag,
          bypassPremiumEmojiEntitlement: flag2,
        };
        result = EmojiStore.searchWithoutFetchingLatest(obj);
      }
      return result;
    },
    items1,
    require("initialize").statesWillNeverBeEqual,
  );
}
export function useFrequentlyUsedEmojis(arg0) {
  _require = arg0;
  const effect = noop.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  items = [EmojiStore];
  return require("initialize").useStateFromStoresArray(items, () => {
    const disambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext(closure_0);
    return disambiguatedEmojiContext.getFrequentlyUsedEmojisWithoutFetchingLatest();
  });
}
export function useFrequentlyUsedReactionEmojis(guildId) {
  _require = guildId;
  const effect = noop.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  items = [EmojiStore];
  return require("initialize").useStateFromStoresArray(items, () => {
    const disambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext(closure_0);
    return disambiguatedEmojiContext.getFrequentlyUsedReactionEmojisWithoutFetchingLatest();
  });
}
export function useFavoriteEmojis(arg0) {
  _require = arg0;
  const effect = noop.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  items = [EmojiStore];
  return require("initialize").useStateFromStoresArray(
    items,
    () => EmojiStore.getDisambiguatedEmojiContext(closure_0).favoriteEmojisWithoutFetchingLatest,
  );
}
export function useIsFavoriteEmoji(guildId, customEmojiFromJoinedGuild) {
  _require = guildId;
  closure_1 = customEmojiFromJoinedGuild;
  const effect = noop.useEffect(() => {
    const FrecencyUserSettingsActionCreators = guildId(dependencyMap[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  items = [EmojiStore];
  return require("initialize").useStateFromStores(items, () => {
    let result = null != closure_1;
    if (result) {
      const disambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext(closure_0);
      result = disambiguatedEmojiContext.isFavoriteEmojiWithoutFetchingLatest(tmp);
    }
    return result;
  });
}
export function useEmojiInPriorityOrder(arg0) {
  _require = arg0;
  const effect = noop.useEffect(() => {
    const FrecencyUserSettingsActionCreators = closure_0(dependencyMap[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  items = [EmojiStore];
  return require("initialize").useStateFromStoresArray(items, () => {
    const disambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext(closure_0);
    return disambiguatedEmojiContext.getEmojiInPriorityOrderWithoutFetchingLatest();
  });
}
export function getEmojiSubCategory(arr, arr2, arg2) {
  if (null == arg2) {
    return constants3.NONE;
  } else {
    const mapped = arr.map((id) => {
      let name = id.id;
      if (name == null) {
        name = id.uniqueName;
      }
      if (name == null) {
        name = id.name;
      }
      return name;
    });
    const mapped1 = arr2.map((id) => id.id);
    if (mapped.includes(arg2)) {
      let TOP_GUILD_EMOJI = constants3.TOP_GUILD_EMOJI;
    } else {
      TOP_GUILD_EMOJI = mapped1.includes(arg2) ? constants3.NEWLY_ADDED_EMOJI : constants3.NONE;
    }
    return TOP_GUILD_EMOJI;
  }
}
export function getSearchPlaceholder(pickerIntention, currentUser) {
  if (pickerIntention === constants8.REACTION) {
    const intl2 = util.intl;
    const string = intl2.string;
    let t = util.t;
    if (currentUser) {
      t = t["h7ES+n"];
      let stringResult = string(t);
    } else {
      stringResult = string(t["6any2A"]);
    }
  } else {
    const intl = util.intl;
    return intl.string(util.t.KgK5qg);
  }
}
