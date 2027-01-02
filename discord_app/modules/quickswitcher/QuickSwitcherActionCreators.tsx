// discord_app/modules/quickswitcher/QuickSwitcherActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import router_utils from "../routing/router_utils.tsx";
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import conjureServerProject from "../conjure/server_workspace/conjureServerProject.tsx";
import transitionToChannel from "../routing/transitionToChannel.tsx";
import useGuildIdForChannelRoute from "../routing/useGuildIdForChannelRoute.tsx";
import ChannelRTCActionCreatorsDefault from "../../actions/ChannelRTCActionCreators.tsx";
import SelectedChannelActionCreatorsDefault from "../../actions/SelectedChannelActionCreators.tsx";
import AnalyticsLocationDefault from "../app_analytics/AnalyticsLocation.tsx";
import safeTransitionTo from "../links/safeTransitionTo.native.tsx";
import ValidationUtilsDefault from "../../utils/ValidationUtils.tsx";
import InstantInviteActionCreatorsDefault from "../../actions/InstantInviteActionCreators.tsx";
import ChannelActionCreatorsDefault from "../../actions/ChannelActionCreators.tsx";
import CollectiblesActionCreators from "../collectibles/CollectiblesActionCreators.tsx";
import transitionToGuild from "../routing/transitionToGuild.native.tsx";
import sortByMatchScore from "../autocompleter/index.tsx";
import GameProfileActionCreatorsDefault from "../game_profile/GameProfileActionCreators.native.tsx";
import GameProfileAnalyticUtils from "../game_profile/GameProfileAnalyticUtils.tsx";
import DimensionActionCreatorsDefault from "../../actions/DimensionActionCreators.tsx";
import ChannelTabRoutes from "../tabs/ChannelTabRoutes.tsx";
import TabsExperiment from "../tabs/TabsExperiment.tsx";
import ChannelTabsActionCreators from "../tabs/ChannelTabsActionCreators.tsx";
import PlaygroundAccessExperiment from "../design/PlaygroundAccessExperiment.tsx";
import showChannelTabLimitToast from "../tabs/showChannelTabLimitToast.native.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import ChannelTabsStore from "../tabs/ChannelTabsStore.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import LibraryApplicationStore from "../../stores/LibraryApplicationStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";
import SelectedGuildStore from "../../stores/SelectedGuildStore.tsx";
import QuickSwitcherStore from "QuickSwitcherStore.tsx";

const require = globalThis.__r;
const safeTransitionToDefault = safeTransitionTo;

require = fn;
function getQuickSwitcherOptions(str) {
  const charAtResult = str.charAt(0);
  if (charAtResult === sortByMatchScore.AutocompleterQuerySymbols.USER) {
    if (charAtResult1 === sortByMatchScore.AutocompleterQuerySymbols.USER) {
      items = [str.slice(2), sortByMatchScore.AutocompleterResultTypes.USER_GLOBAL];
      let items1 = items;
    }
    charAtResult1 = str.charAt(1);
    const obj = { query: null, queryMode: null };
    [obj.query, obj.queryMode] = items1;
    return obj;
  }
  let tmp5 = closure_22[charAtResult];
  if (tmp5 == null) {
    tmp5 = null;
  }
  items1 = [str.replace(regExp, ""), tmp5];
}
function trackClose(QUICKSWITCHER_RESULT_SELECTED, type) {
  let flag = QuickSwitcherStore;
  if (QuickSwitcherStore === undefined) {
    flag = false;
  }
  const props = QuickSwitcherStore.getProps();
  ({ results, queryMode, query } = props);
  const guildId = SelectedGuildStore.getGuildId();
  const channelId = SelectedChannelStore.getChannelId(guildId);
  const obj2 = sortByMatchScore;
  const tmp6 = results[obj2.findNextSelectedResult(obj2, sortByMatchScore.FindResultDirections.DOWN, -1, results)];
  const isEmailResult = ValidationUtilsDefault.isEmail(query);
  const isPhoneNumberResult = ValidationUtilsDefault.isPhoneNumber(query);
  const isUserTagLikeResult = ValidationUtilsDefault.isUserTagLike(query);
  let tmp11 = null != channelId;
  if (tmp11) {
    tmp11 = isStaticChannelRoute(channelId);
  }
  let tmp13;
  if (!tmp11) {
    tmp13 = channelId;
  }
  const obj6 = {
    current_channel_id: tmp13,
    current_channel_static_route: null,
    current_guild_id: null,
    is_tab_picker: null,
    query_mode: null,
    query_length: null,
    max_query_length: null,
    is_email_like: null,
    is_phone_like: null,
    is_username_like: null,
    query: null,
    top_result_type: null,
    top_result_score: null,
    num_results_total: null,
    num_results_users: null,
    num_results_text_channels: null,
    num_results_voice_channels: null,
    num_results_guilds: null,
    num_results_group_dms: null,
  };
  let tmp14;
  if (tmp11) {
    tmp14 = channelId;
  }
  obj6.current_channel_static_route = tmp14;
  obj6.current_guild_id = guildId;
  obj6.is_tab_picker = flag;
  if (queryMode == null) {
    queryMode = "GENERAL";
  }
  obj6.query_mode = queryMode;
  obj6.query_length = query.length;
  obj6.max_query_length = props.maxQueryLength;
  obj6.is_email_like = isEmailResult;
  obj6.is_phone_like = isPhoneNumberResult;
  obj6.is_username_like = isUserTagLikeResult;
  let tmp15 = null;
  if (!isEmailResult) {
    tmp15 = null;
    if (!isPhoneNumberResult) {
      tmp15 = null;
      if (!isUserTagLikeResult) {
        tmp15 = query;
      }
    }
  }
  obj6.query = tmp15;
  if (null == tmp6) {
    obj6.top_result_type = null;
    let score = null;
    if (null != tmp6) {
      score = tmp6.score;
    }
    obj6.top_result_score = score;
    obj6.num_results_total = QuickSwitcherStore.getResultTotals();
    obj6.num_results_users = QuickSwitcherStore.getResultTotals(sortByMatchScore.AutocompleterResultTypes.USER);
    obj6.num_results_text_channels = QuickSwitcherStore.getResultTotals(
      sortByMatchScore.AutocompleterResultTypes.TEXT_CHANNEL,
    );
    obj6.num_results_voice_channels = QuickSwitcherStore.getResultTotals(
      sortByMatchScore.AutocompleterResultTypes.VOICE_CHANNEL,
    );
    obj6.num_results_guilds = QuickSwitcherStore.getResultTotals(sortByMatchScore.AutocompleterResultTypes.GUILD);
    obj6.num_results_group_dms = QuickSwitcherStore.getResultTotals(sortByMatchScore.AutocompleterResultTypes.GROUP_DM);
    if (null != channelId) {
      const channel = ChannelStore.getChannel(channelId);
      let type1 = null;
      if (null != channel) {
        type1 = channel.type;
      }
      obj6.current_channel_type = type1;
    }
    if (null != type) {
      ({ type: type3, record } = type);
      if (null == type) {
        obj6.selected_type = null;
        obj6.selected_score = tmp27;
        obj6.selected_index = results.indexOf(type);
        if (sortByMatchScore.AutocompleterResultTypes.GUILD === type3) {
          obj6.selected_guild_id = record.id;
        } else {
          if (sortByMatchScore.AutocompleterResultTypes.TEXT_CHANNEL !== type3) {
            if (sortByMatchScore.AutocompleterResultTypes.VOICE_CHANNEL !== type3) {
              if (sortByMatchScore.AutocompleterResultTypes.GROUP_DM === type3) {
                obj6.selected_channel_id = record.id;
              } else if (sortByMatchScore.AutocompleterResultTypes.USER === type3) {
                obj6.selected_user_id = record.id;
              }
            }
          }
          if (record instanceof ChannelRecordBase) {
            let guild_id = null;
            if (null != record.guild_id) {
              guild_id = record.guild_id;
            }
            obj6.selected_guild_id = guild_id;
          }
          obj6.selected_channel_id = record.id;
        }
      } else if (type.type === sortByMatchScore.AutocompleterResultTypes.IN_APP_NAVIGATION) {
        let type2 = `${type.type}_${type.record.type}`;
      } else {
        type2 = type.type;
      }
    }
    AnalyticsUtilsDefault.track(QUICKSWITCHER_RESULT_SELECTED, obj6);
    const tmp7Result = AnalyticsUtilsDefault;
  } else if (tmp6.type === sortByMatchScore.AutocompleterResultTypes.IN_APP_NAVIGATION) {
    type = `${tmp6.type}_${tmp6.record.type}`;
  } else {
    type = tmp6.type;
  }
}
function show() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "KEYBIND";
  }
  let str2 = arg1;
  if (arg1 === undefined) {
    str2 = "";
  }
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  if (!QuickSwitcherStore.isOpen()) {
    const guildId = SelectedGuildStore.getGuildId();
    const channelId = SelectedChannelStore.getChannelId(guildId);
    let tmp6;
    if (null != channelId) {
      const channel = ChannelStore.getChannel(channelId);
      let type = null;
      if (null != channel) {
        type = channel.type;
      }
      tmp6 = type;
    }
    const obj3 = { source: str, current_guild_id: guildId, current_channel_id: channelId, current_channel_type: tmp6 };
    AnalyticsUtilsDefault.track(constants.QUICKSWITCHER_OPENED, obj3);
  }
  const obj5 = { type: "QUICKSWITCHER_SHOW" };
  const merged = Object.assign(getQuickSwitcherOptions(str2));
  obj5.isTabPicker = obj.isTabPicker;
  DispatcherDefault.dispatch(obj5);
}
function switchToResult(record) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  trackClose(constants.QUICKSWITCHER_RESULT_SELECTED, record, QuickSwitcherStore.isTabPicker());
  DispatcherDefault.dispatch({ type: "QUICKSWITCHER_HIDE" });
  ({ type, record } = record);
  const obj2 = { page: constants2.QUICK_SWITCHER };
  if (sortByMatchScore.AutocompleterResultTypes.GUILD === type) {
    transitionToGuild.transitionToGuild(record.id, { navigationReplace: true });
    const tmp5Result = transitionToGuild;
  } else if (sortByMatchScore.AutocompleterResultTypes.TEXT_CHANNEL === type) {
    const channel = ChannelStore.getChannel(record.id);
    if (null != channel) {
      const id4 = channel.id;
      const obj3 = { state: null, navigationReplace: true };
      const obj4 = { analyticsSource: obj2 };
      obj3.state = obj4;
      if (tmp5Result16.switchToOpenChannelTab(id4, "quick_switcher", obj3)) {
        const activeTab = ChannelTabsStore.getActiveTab();
        let kind;
        if (activeTab != null) {
          kind = activeTab.kind;
        }
        if ("channel" === kind) {
          const guildId = activeTab.guildId;
        }
      } else {
        const result = transitionToChannel.transitionToChannelFromDirectNavigation(id4, obj3);
        const tmp5Result17 = transitionToChannel;
      }
      tmp5Result16 = ChannelTabsActionCreators;
    }
  } else if (sortByMatchScore.AutocompleterResultTypes.VOICE_CHANNEL === type) {
    const channel1 = ChannelStore.getChannel(record.id);
    if (null != channel1) {
      if (flag) {
        ChannelRTCActionCreatorsDefault.updateChatOpen(record.id, true);
        const tmp2Result = ChannelRTCActionCreatorsDefault;
      } else {
        const voiceChannel = SelectedChannelActionCreatorsDefault.selectVoiceChannel(record.id);
        const tmp2Result7 = SelectedChannelActionCreatorsDefault;
        ChannelTabsActionCreators.showCallViewOnJoin(record.id);
        const tmp5Result18 = ChannelTabsActionCreators;
      }
      const id3 = channel1.id;
      const obj5 = { state: null, navigationReplace: true };
      const obj6 = { analyticsSource: obj2 };
      obj5.state = obj6;
      if (tmp5Result19.switchToOpenChannelTab(id3, "quick_switcher", obj5)) {
        const activeTab1 = ChannelTabsStore.getActiveTab();
        let kind1;
        if (activeTab1 != null) {
          kind1 = activeTab1.kind;
        }
        if ("channel" === kind1) {
          const guildId2 = activeTab1.guildId;
        }
      } else {
        const result1 = transitionToChannel.transitionToChannelFromDirectNavigation(id3, obj5);
        const tmp5Result20 = transitionToChannel;
      }
      tmp5Result19 = ChannelTabsActionCreators;
    }
  } else if (sortByMatchScore.AutocompleterResultTypes.USER === type) {
    const dMFromUserId = ChannelStore.getDMFromUserId(record.id);
    if (null == dMFromUserId) {
      const channel2 = ChannelStore.getChannel(dMFromUserId);
      let result2 = null != channel2;
      if (result2) {
        result2 = useGuildIdForChannelRoute.shouldOpenInFavoritesGuild(channel2, "QuickSwitcher");
        const tmp5Result21 = useGuildIdForChannelRoute;
      }
      if (result2) {
        router_utils.transitionTo(closure_1_19.CHANNEL(gesture, channel2.id), {
          openChannel: true,
          navigationReplace: true,
        });
        const tmp5Result22 = router_utils;
      } else {
        const obj7 = { recipientIds: null, location: "Quickswitcher" };
        items = [record.id];
        obj7.recipientIds = items;
        ChannelActionCreatorsDefault.openPrivateChannel(obj7);
        const tmp2Result8 = ChannelActionCreatorsDefault;
      }
      DimensionActionCreatorsDefault.channelListScrollTo(
        result2 ? gesture : state,
        ChannelStore.getDMFromUserId(record.id),
      );
      const tmp2Result9 = DimensionActionCreatorsDefault;
      const tmp36 = result2 ? gesture : state;
    } else {
      ChannelTabsActionCreators;
    }
  } else if (sortByMatchScore.AutocompleterResultTypes.GROUP_DM === type) {
    const id2 = record.id;
    const obj8 = { navigationReplace: true };
    if (tmp5Result24.switchToOpenChannelTab(id2, "quick_switcher", obj8)) {
      const activeTab2 = ChannelTabsStore.getActiveTab();
      let kind2;
      if (activeTab2 != null) {
        kind2 = activeTab2.kind;
      }
      let guildId1;
      if ("channel" === kind2) {
        guildId1 = activeTab2.guildId;
      }
      let result3 = guildId1;
    } else {
      result3 = transitionToChannel.transitionToChannelFromDirectNavigation(id2, obj8);
      const tmp5Result25 = transitionToChannel;
    }
    tmp5Result24 = ChannelTabsActionCreators;
    if (result3 == null) {
      result3 = state;
    }
    DimensionActionCreatorsDefault.channelListScrollTo(result3, record.id);
    const tmp2Result10 = DimensionActionCreatorsDefault;
  } else if (sortByMatchScore.AutocompleterResultTypes.APPLICATION === type) {
    const activeLibraryApplication = LibraryApplicationStore.getActiveLibraryApplication(record.id);
    const id = record.id;
    ({ QUICK_SWITCHER, QUICK_SWITCHER: QUICK_SWITCHER2 } = closure_1_17);
    const resolved = Promise.resolve();
  } else if (sortByMatchScore.AutocompleterResultTypes.GAME_PROFILE === type) {
    const obj9 = { gameId: record.id, gameProfileModalChecks: null, source: null };
    const obj10 = { shouldOpenGameProfile: true, gameId: record.id };
    obj9.gameProfileModalChecks = obj10;
    obj9.source = GameProfileAnalyticUtils.GameProfileSources.QuickSwitcher;
    GameProfileActionCreatorsDefault.openGameProfileModal(obj9);
    const tmp2Result11 = GameProfileActionCreatorsDefault;
  } else if (sortByMatchScore.AutocompleterResultTypes.LINK === type) {
    if (null != record.inviteCode) {
      (function openInviteFromQuickSwitcher() {
        const self = this;
        const apply = closure_1_29.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(record.inviteCode);
    } else {
      const result4 = safeTransitionTo.safeTransitionToForDirectNavigation(record.path, { navigationReplace: true });
      const tmp5Result26 = safeTransitionTo;
    }
  } else if (sortByMatchScore.AutocompleterResultTypes.IN_APP_NAVIGATION === type) {
    if (record.record.type !== InAppNavigationType.SETTINGS) {
      if (record.record.type === InAppNavigationType.PLAYGROUND) {
        PlaygroundAccessExperiment;
      } else if (record.record.type === InAppNavigationType.SHOP_ORBS_TAB) {
        const obj11 = { tab: CollectibleShopTab.ORBS, analyticsLocations: null, analyticsSource: null };
        const items1 = [AnalyticsLocationDefault.QUICK_SWITCHER];
        obj11.analyticsLocations = items1;
        obj11.analyticsSource = AnalyticsLocationDefault.QUICK_SWITCHER;
        CollectiblesActionCreators.openCollectiblesShop(obj11);
        const tmp5Result28 = CollectiblesActionCreators;
      } else {
        if (record.record.type !== InAppNavigationType.CONJURE_PROJECT) {
          if (record.record.type !== InAppNavigationType.CONJURE_HOME) {
            safeTransitionToDefault(record.path, { navigationReplace: true });
          }
        }
        if (record.record.type === InAppNavigationType.CONJURE_PROJECT) {
          if (null != record.record.projectId) {
            let path = conjureServerProject.conjureProjectRoute(record.record.projectId);
            const tmp5Result29 = conjureServerProject;
          }
          router_utils.transitionTo(path, { navigationReplace: true });
          const tmp5Result30 = router_utils;
        }
        path = record.record.path;
      }
    }
  }
  DispatcherDefault.dispatch({ type: "QUICKSWITCHER_SWITCH_TO", result: record });
  const obj12 = { type: "QUICKSWITCHER_SWITCH_TO", result: record };
  const tmp2Result12 = DispatcherDefault;
}
let closure_29 = async function _openInviteFromQuickSwitcher(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "Icon", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp5;
          closure_1 = tmp2;
          closure_129_0 = closure_0;
          let invite;
          c3 = 1;
          c4 = 1;
          const obj5 = {
            value: InstantInviteActionCreatorsDefault.resolveInvite(closure_0, "Quick Switcher"),
            done: false,
          };
          return obj5;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        invite = value.invite;
        if (null != invite) {
          const obj7 = { type: "INVITE_MODAL_OPEN", invite, code: closure_129_0, context: closure_130_15.APP };
          closure_130_1(closure_130_2[16]).dispatch(obj7);
          const obj = closure_130_1(closure_130_2[16]);
        }
        c4 = 3;
        return { value: "Icon", done: null };
      }
    } catch (tmp20) {
      c4 = tmp;
      throw tmp20;
    }
  }
};
let InAppNavigationType = fn(6271).InAppNavigationType;
const ChannelRecordBase = fn(5253).ChannelRecordBase;
const Constants = fn(1071);
({
  Layers,
  ME: map1,
  FAVORITES: closure_14,
  AppContext: closure_15,
  AnalyticEvents: closure_16,
  AnalyticsLocations: closure_17,
  AnalyticsPages: closure_18,
  Routes: closure_19,
} = Constants);
const isStaticChannelRoute = fn(5256).isStaticChannelRoute;
const CollectibleShopTab = fn(1073).CollectibleShopTab;
let obj = {};
obj[fn(9226).AutocompleterQuerySymbols.USER] = fn(9226).AutocompleterResultTypes.USER;
obj[fn(9226).AutocompleterQuerySymbols.TEXT_CHANNEL] = fn(9226).AutocompleterResultTypes.TEXT_CHANNEL;
obj[fn(9226).AutocompleterQuerySymbols.VOICE_CHANNEL] = fn(9226).AutocompleterResultTypes.VOICE_CHANNEL;
obj[fn(9226).AutocompleterQuerySymbols.GUILD] = fn(9226).AutocompleterResultTypes.GUILD;
obj[fn(9226).AutocompleterQuerySymbols.GAME_PROFILE] = fn(9226).AutocompleterResultTypes.GAME_PROFILE;
let closure_22 = Object.freeze(obj);
const regExp = new RegExp(
  "^" +
    fn(9226).AutocompleterQuerySymbols.USER +
    "|" +
    fn(9226).AutocompleterQuerySymbols.TEXT_CHANNEL +
    "|" +
    fn(9226).AutocompleterQuerySymbols.VOICE_CHANNEL +
    "|\\" +
    fn(9226).AutocompleterQuerySymbols.GUILD +
    "|\\" +
    fn(9226).AutocompleterQuerySymbols.GAME_PROFILE,
);
let items = [, ,];
({ SETTINGS: arr[0], PLAYGROUND: arr[1], SHOP_ORBS_TAB: arr[2] } = InAppNavigationType);
const set = new Set(items);
const size = fn(2);
let result = size.fileFinishedImporting("modules/quickswitcher/QuickSwitcherActionCreators.tsx");

export { getQuickSwitcherOptions };
export function trackOpen(source) {
  if (!QuickSwitcherStore.isOpen()) {
    const guildId = SelectedGuildStore.getGuildId();
    const channelId = SelectedChannelStore.getChannelId(guildId);
    let tmp6;
    if (null != channelId) {
      const channel = ChannelStore.getChannel(channelId);
      let type = null;
      if (null != channel) {
        type = channel.type;
      }
      tmp6 = type;
    }
    const obj2 = { source, current_guild_id: guildId, current_channel_id: channelId, current_channel_type: tmp6 };
    AnalyticsUtilsDefault.track(constants.QUICKSWITCHER_OPENED, obj2);
  }
}
export { trackClose };
export { show };
export function hide() {
  trackClose(constants.QUICKSWITCHER_CLOSED, undefined, QuickSwitcherStore.isTabPicker());
  DispatcherDefault.dispatch({ type: "QUICKSWITCHER_HIDE" });
}
export function toggle() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "KEYBIND";
  }
  if (QuickSwitcherStore.isTabPicker()) {
    trackClose(constants.QUICKSWITCHER_CLOSED, undefined, QuickSwitcherStore.isTabPicker());
    DispatcherDefault.dispatch({ type: "QUICKSWITCHER_HIDE" });
    show(str);
  } else if (QuickSwitcherStore.isOpen()) {
    trackClose(constants.QUICKSWITCHER_CLOSED, undefined, QuickSwitcherStore.isTabPicker());
    DispatcherDefault.dispatch({ type: "QUICKSWITCHER_HIDE" });
  } else {
    show(str);
  }
}
export function search(arg0) {
  const merged = Object.assign(getQuickSwitcherOptions(arg0));
  DispatcherDefault.dispatch({ type: "QUICKSWITCHER_SEARCH" });
}
export function selectResult(selectedIndex) {
  DispatcherDefault.dispatch({ type: "QUICKSWITCHER_SELECT", selectedIndex });
}
export const SPECIAL_IN_APP_NAVIGATION_TYPES = set;
export { switchToResult };
export function switchToResultInNewTab(type) {
  _require = type;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let str = obj.source;
  if (str === undefined) {
    str = "quick_switcher";
  }
  let prop = obj.newTabPickerSelection;
  if (prop === undefined) {
    prop = null;
  }
  asyncGeneratorStep = undefined;
  let record2;
  InAppNavigationType = undefined;
  let path;
  type = type.type;
  if (require("sortByMatchScore").AutocompleterResultTypes.TEXT_CHANNEL !== type) {
    if (tmp2(tmp3[13]).AutocompleterResultTypes.VOICE_CHANNEL !== type) {
      if (tmp2(tmp3[13]).AutocompleterResultTypes.GROUP_DM !== type) {
        if (tmp2(tmp3[13]).AutocompleterResultTypes.DM !== type) {
          if (tmp2(tmp3[13]).AutocompleterResultTypes.USER === type) {
            trackClose(constants.QUICKSWITCHER_RESULT_SELECTED, type, QuickSwitcherStore.isTabPicker());
            str(tmp3[16]).dispatch({ type: "QUICKSWITCHER_HIDE" });
            let obj4 = str(tmp3[16]);
            let obj2 = { type: "QUICKSWITCHER_SWITCH_TO", result: type };
            str(tmp3[16]).dispatch(obj2);
            let obj5 = str(tmp3[16]);
            if (tmp2Result.ensureRoomForChannelTab()) {
              asyncGeneratorStep = path.getActiveTabId();
              asyncGeneratorStep(async () => {
                if (c3 === 2) {
                  c3 = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp4 === 3) {
                  if (arg0 === 1) {
                    throw value;
                  } else if (arg0 === 2) {
                    const obj2 = { value, done: true };
                    return obj2;
                  } else {
                    return { value: "Icon", done: null };
                  }
                } else {
                  try {
                    c3 = 2;
                    if (0 === dependencyMap) {
                      if (arg0 === 1) {
                        c3 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c3 = 3;
                        const obj3 = { value, done: true };
                        return obj3;
                      } else {
                        closure_128_0 = undefined;
                        const obj5 = { recipientIds: null, location: "Quickswitcher", navigateToChannel: false };
                        items = [tmp5.record.id];
                        obj5.recipientIds = items;
                        dependencyMap = 1;
                        c3 = 1;
                        const obj6 = { value: tmp2(8192).openPrivateChannel(obj5), done: false };
                        return obj6;
                      }
                    } else if (arg0 === 1) {
                      c3 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c3 = 3;
                      const obj7 = { value, done: true };
                      return obj7;
                    } else {
                      closure_128_0 = value;
                      const obj = tmp5(14486);
                      const obj8 = { sourceTabId: closure_129_3, newTabPickerSelection: closure_129_2 };
                      obj.openChannelTabActive(closure_128_0, null, closure_129_1, obj8);
                      c3 = 3;
                      return { value: "Icon", done: null };
                    }
                  } catch (tmp21) {
                    c3 = tmp;
                    throw tmp21;
                  }
                }
              })().catch(() => {});
              const promise = (async () => {
                if (c3 === 2) {
                  c3 = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp4 === 3) {
                  if (arg0 === 1) {
                    throw value;
                  } else if (arg0 === 2) {
                    const obj2 = { value, done: true };
                    return obj2;
                  } else {
                    return { value: "Icon", done: null };
                  }
                } else {
                  try {
                    c3 = 2;
                    if (0 === dependencyMap) {
                      if (arg0 === 1) {
                        c3 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c3 = 3;
                        const obj3 = { value, done: true };
                        return obj3;
                      } else {
                        closure_128_0 = undefined;
                        const obj5 = { recipientIds: null, location: "Quickswitcher", navigateToChannel: false };
                        items = [tmp5.record.id];
                        obj5.recipientIds = items;
                        dependencyMap = 1;
                        c3 = 1;
                        const obj6 = { value: tmp2(8192).openPrivateChannel(obj5), done: false };
                        return obj6;
                      }
                    } else if (arg0 === 1) {
                      c3 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c3 = 3;
                      const obj7 = { value, done: true };
                      return obj7;
                    } else {
                      closure_128_0 = value;
                      const obj = tmp5(14486);
                      const obj8 = { sourceTabId: closure_129_3, newTabPickerSelection: closure_129_2 };
                      obj.openChannelTabActive(closure_128_0, null, closure_129_1, obj8);
                      c3 = 3;
                      return { value: "Icon", done: null };
                    }
                  } catch (tmp21) {
                    c3 = tmp;
                    throw tmp21;
                  }
                }
              })();
            }
            tmp2Result = tmp2(tmp3[33]);
          } else {
            function navigateInNewTab(path, fn) {
              if (obj.getTabsExperimentEnabled("switchToResultInNewTab")) {
                trackClose(constants.QUICKSWITCHER_RESULT_SELECTED, result, QuickSwitcherStore.isTabPicker());
                DispatcherDefault.dispatch({ type: "QUICKSWITCHER_HIDE" });
                const obj4 = { type: "QUICKSWITCHER_SWITCH_TO", result };
                DispatcherDefault.dispatch(obj4);
                if (tmpResult.ensureRoomForChannelTab()) {
                  if (0 !== ChannelTabsStore.getTabs().length) {
                    let tabLocationForPath = ChannelTabRoutes.getTabLocationForPath(path);
                    if (tabLocationForPath == null) {
                      tabLocationForPath = ChannelTabRoutes.getFriendsTabLocation();
                      const tmpResult5 = ChannelTabRoutes;
                    }
                    const tmpResult4 = ChannelTabRoutes;
                    if (tmpResult6.openTabWithoutHistory(tabLocationForPath, str, prop)) {
                      fn();
                    }
                    tmpResult6 = ChannelTabsActionCreators;
                  } else {
                    fn();
                  }
                }
                tmpResult = showChannelTabLimitToast;
              } else {
                switchToResult(result);
              }
              obj = TabsExperiment;
            }
            if (tmp2(tmp3[13]).AutocompleterResultTypes.GUILD === type) {
              const CHANNEL = closure_19.CHANNEL;
              items = [type.record.id];
              HermesBuiltin.arraySpread(tmp2(tmp3[36]).getGuildTransitionRoute(type.record.id), 1);
              navigateInNewTab(HermesBuiltin.apply(items, closure_19), () =>
                transitionToGuild.transitionToGuild(result.record.id, { navigationReplace: true }),
              );
              const tmp2Result5 = tmp2(tmp3[36]);
            } else if (tmp2(tmp3[13]).AutocompleterResultTypes.LINK === type) {
              record2 = type.record;
              if (null != record2.inviteCode) {
                switchToResult(type);
              } else {
                navigateInNewTab(record2.path, () =>
                  safeTransitionTo.safeTransitionToForDirectNavigation(record2.path, { navigationReplace: true }),
                );
              }
            } else if (tmp2(tmp3[13]).AutocompleterResultTypes.IN_APP_NAVIGATION === type) {
              if (set.has(type.record.type)) {
                switchToResult(type);
              } else {
                const record = type.record;
                InAppNavigationType =
                  record.type === InAppNavigationType.CONJURE_PROJECT || record.type === tmp7.CONJURE_HOME;
                if (record.type === InAppNavigationType.CONJURE_PROJECT) {
                  if (null != record.projectId) {
                    path = tmp2(tmp3[32]).conjureProjectRoute(record.projectId);
                    const tmp2Result6 = tmp2(tmp3[32]);
                  }
                  navigateInNewTab(path, () => {
                    if (closure_5) {
                      let transitionToResult = router_utils.transitionTo(path, { navigationReplace: true });
                    } else {
                      transitionToResult = safeTransitionToDefault(path, { navigationReplace: true });
                    }
                    return transitionToResult;
                  });
                }
                path = record.path;
              }
            } else {
              switchToResult(type);
            }
          }
        }
      }
    }
  }
  const channel = ChannelStore.getChannel(type.record.id);
  if (null == channel) {
    switchToResult(type);
  } else {
    const id = channel.id;
    let guildId = channel.getGuildId();
    if (guildId == null) {
      guildId = null;
    }
    trackClose(constants.QUICKSWITCHER_RESULT_SELECTED, type, QuickSwitcherStore.isTabPicker());
    str(tmp3[16]).dispatch({ type: "QUICKSWITCHER_HIDE" });
    const obj9 = str(tmp3[16]);
    let obj3 = { type: "QUICKSWITCHER_SWITCH_TO", result: type };
    str(tmp3[16]).dispatch(obj3);
    const obj10 = str(tmp3[16]);
    if (tmp2Result7.ensureRoomForChannelTab()) {
      const tmp2Result8 = tmp2(tmp3[17]);
      let obj6 = { newTabPickerSelection: prop };
      tmp2Result8.openChannelTabActive(id, guildId, str, obj6);
    }
    tmp2Result7 = tmp2(tmp3[33]);
  }
}
