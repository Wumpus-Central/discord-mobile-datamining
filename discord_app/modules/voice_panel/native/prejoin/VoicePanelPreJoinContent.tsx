// discord_app/modules/voice_panel/native/prejoin/VoicePanelPreJoinContent.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import discord_common_AnalyticsUtils from "../../../../../discord_common/js/packages/analytics-utils/AnalyticsUtils.tsx";
import _modDef1662 from "../../../../../_runtime/metro/01662__.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useTrackImpressionDefault from "../../../app_analytics/useTrackImpression.tsx";
import StreamKeyUtils from "../../../go_live/utils/StreamKeyUtils.tsx";
import NicknameUtilsDefault from "../../../../utils/NicknameUtils.tsx";
import SelectedChannelActionCreatorsDefault from "../../../../actions/SelectedChannelActionCreators.tsx";
import NativeViewDefault from "../../../core/native/NativeView.tsx";
import CircleErrorIcon from "../../../../design/components/Icon/native/redesign/generated/CircleErrorIcon.tsx";
import useGetOrFetchApplicationsDefault from "../../../applications/useGetOrFetchApplications.tsx";
import StageChannelModalActionCreators from "../../../stage_channels/StageChannelModalActionCreators.tsx";
import FormComponents from "../shared/FormComponents.tsx";
import VoicePanelStateContextDefault from "../VoicePanelStateContext.tsx";
import CallTransferDockedCall from "../../../call_transfer/native/CallTransferDockedCall.tsx";
import StreamActionCreators from "../../../../actions/StreamActionCreators.tsx";
import roundToNearestPixelDefault from "../utils/roundToNearestPixel.tsx";
import useControlsLockDefault from "../controls/useControlsLock.tsx";
import useActivityUsersDefault from "../../../activities/useActivityUsers.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import EmbeddedActivitiesStore from "../../../activities/EmbeddedActivitiesStore.tsx";
import GameConsoleStore from "../../../game_console/GameConsoleStore.tsx";
import VoiceChannelBlockedUserStore from "../../../shared_space_warnings/VoiceChannelBlockedUserStore.tsx";
import ApplicationStreamingStore from "../../../../stores/ApplicationStreamingStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import MediaEngineStore from "../../../../stores/MediaEngineStore.tsx";
import PermissionStore from "../../../../stores/PermissionStore.tsx";
import SessionsStore from "../../../../stores/SessionsStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";
import VoiceStateStore from "../../../../stores/VoiceStateStore.tsx";
import SortedVoiceStateStore from "../../../../stores/views/SortedVoiceStateStore.tsx";

require = fn;
function StreamPreview(channelId) {
  ({ voiceState, stream } = channelId);
  channelId = channelId.channelId;
  let setFocused;
  const tmp = closure_28();
  const context = noop.useContext(channelId(setFocused[25]));
  setFocused = context.setFocused;
  items = [ChannelStore];
  const stateFromStores = stream(setFocused[26]).useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const obj = stream(setFocused[26]);
  const items1 = [stateFromStores, channelId, stream, setFocused];
  const shouldHideChannelContent = stream(setFocused[27]).useShouldHideChannelContent(stateFromStores);
  const callback = noop.useCallback(() => {
    let isGuildStageVoiceResult;
    if (stateFromStores != null) {
      isGuildStageVoiceResult = stateFromStores.isGuildStageVoice();
    }
    if (isGuildStageVoiceResult) {
      StageChannelModalActionCreators.connectAndOpen(stateFromStores);
    } else {
      const voiceChannel = SelectedChannelActionCreatorsDefault.selectVoiceChannel(channelId);
      StreamActionCreators.watchStream(stream, { forceMultiple: true });
      setFocused(StreamKeyUtils.encodeStreamKey(stream));
    }
  }, items1);
  let obj3 = stream(setFocused[27]);
  const items2 = [PermissionStore];
  let isGuildStageVoiceResult;
  const stateFromStores1 = stream(setFocused[26]).useStateFromStores(items2, () =>
    PermissionStore.can(constants3.CONNECT, stateFromStores),
  );
  if (stateFromStores != null) {
    isGuildStageVoiceResult = stateFromStores.isGuildStageVoice();
  }
  if (!isGuildStageVoiceResult) {
    let obj2 = { style: tmp.activityInfoWrapper, children: null };
    let obj5 = { variant: "body-sm/semibold", style: tmp.activityInfoHeader, color: "text-default", children: null };
    const intl = stream(tmp3[34]).intl;
    let username = voiceState.nick;
    if (username == null) {
      username = voiceState.user.username;
    }
    const obj6 = { username };
    obj5.children = intl.format(stream(tmp3[34]).t.I0mOAs, obj6);
    const items3 = [closure_25(stream(tmp3[33]).Text, obj5)];
    const obj7 = { style: tmp.previewImageWrapper, children: null };
    const tmp2Result = tmp2(tmp3[32]);
    const obj8 = { mode: context.mode, disabled: !stateFromStores1, stream, illustrated: true, onPress: callback };
    obj7.children = closure_25(stream(tmp3[35]).VoicePanelStreamPreview, obj8);
    items3[1] = closure_25(tmp2(tmp3[32]), obj7);
    obj2.children = items3;
    let tmp11Result = closure_26(tmp2Result, obj2);
    const tmp2Result2 = tmp2(tmp3[32]);
  } else {
    tmp11Result = null;
  }
  return tmp11Result;
}
function ActivityInfo(activity) {
  activity = activity.activity;
  _require = activity;
  const analyticsLocations = activity.analyticsLocations;
  importDefault = analyticsLocations;
  let embeddedActivityJoinability;
  noop = undefined;
  const tmp = closure_28();
  items = [activity.applicationId];
  const first = embeddedActivityJoinability(useGetOrFetchApplicationsDefault(items), 1)[0];
  dependencyMap = first;
  const embeddedActivityLocationChannelId =
    require("embeddedActivityLocationUtils").getEmbeddedActivityLocationChannelId(activity.location);
  let obj2 = require("embeddedActivityLocationUtils");
  const obj3 = noop;
  const context = noop.useContext(VoicePanelStateContextDefault);
  const channelId = context.channelId;
  const arr2 = useActivityUsersDefault(activity.applicationId, embeddedActivityLocationChannelId);
  [r10039, tmp8] = embeddedActivityJoinability(
    noop.useState(() => _undefined(_undefined3[39]).getWindowDimensions().width - 2 * (EDGE_GUTTER + 16)),
    2,
  );
  const tmp7 = embeddedActivityJoinability(
    noop.useState(() => _undefined(_undefined3[39]).getWindowDimensions().width - 2 * (EDGE_GUTTER + 16)),
    2,
  );
  const items1 = [closure_31, context.windowDimensions];
  _require = undefined;
  [tmp9, tmp10] = items1;
  class VoicePanelPreJoinContentTsx1 {
    constructor() {
      return closure_0.get().width;
    }
  }
  const items2 = [tmp10];
  VoicePanelPreJoinContentTsx1.__closure = items2;
  VoicePanelPreJoinContentTsx1.__workletHash = 4150408530277;
  VoicePanelPreJoinContentTsx1.__initData = tmp9;
  const items3 = [closure_32, require("../../../../../_runtime/metro/01715__.js").scheduleOnRN, tmp8, EDGE_GUTTER];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp11, tmp12, tmp13, tmp14] = items3;
  class VoicePanelPreJoinContentTsx2 {
    constructor(arg0, arg1) {
      if (activity !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_2;
        num = 16;
        num2 = 2;
        tmp4 = closure_0(closure_1, activity - 2 * (closure_2 + 16));
      }
      return;
    }
  }
  const items4 = [tmp12, tmp13, tmp14];
  VoicePanelPreJoinContentTsx2.__closure = items4;
  VoicePanelPreJoinContentTsx2.__workletHash = 12447763002016;
  VoicePanelPreJoinContentTsx2.__initData = tmp11;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    VoicePanelPreJoinContentTsx1,
    VoicePanelPreJoinContentTsx2,
  );
  let obj4 = require("../../../../../_runtime/metro/01662__.js");
  const tmp4Result = require("getEmbeddedActivityJoinability");
  embeddedActivityJoinability = tmp4Result.useEmbeddedActivityJoinability({
    userId: AuthenticationStore.getId(),
    channelId,
    application: first,
  });
  const tmp17 =
    embeddedActivityJoinability === require("getEmbeddedActivityJoinability").EmbeddedActivityJoinability.CAN_JOIN;
  noop = tmp17;
  const items5 = [activity.launchId, analyticsLocations, first, tmp17, channelId, embeddedActivityJoinability];
  const callback = obj3.useCallback(() => {
    let obj = { embeddedActivityJoinability, handleCanJoin: null };
    closure_0 = channelId(function* () {
      if (v3 === 2) {
        v3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj4 = { value, done: true };
          return obj4;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          v3 = 2;
          if (0 === num3) {
            num3 = 1;
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else if (closure_1_5) {
              if (null != inputApplication) {
                const obj6 = {
                  channelId,
                  applicationId: inputApplication.id,
                  launchId: v3.launchId,
                  inputApplication,
                  analyticsLocations: num3,
                };
                v3 = num3;
                const obj7 = { value: v3(14736).maybeJoinEmbeddedActivity(obj6), done: false };
                return obj7;
              }
            } else {
              const voiceChannel = _undefined2(6239).selectVoiceChannel(channelId);
              const obj2 = _undefined2(6239);
            }
          } else {
            num3 = 1;
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj = { value, done: true };
              return obj;
            }
          }
          v3 = 3;
        } catch (tmp17) {
          v3 = tmp;
          throw tmp17;
        }
      }
    });
    obj.handleCanJoin = function handleCanJoin() {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    _undefined2(_undefined3[43])(obj);
  }, items5);
  let tmp21Result = null;
  if (null != first) {
    let obj5 = { style: tmp.activityInfoWrapper, children: null };
    let obj6 = { variant: "body-sm/semibold", style: tmp.activityInfoHeader, color: "text-default", children: null };
    const intl = tmp4(1114).intl;
    let obj7 = { n: arr2.length };
    obj6.children = intl.format(tmp4(1114).t["n/IJ6Y"], obj7);
    const items6 = [closure_25(tmp4(5925).Text, obj6)];
    const obj8 = {
      activeOpacity: 0.7,
      onPress: callback,
      style: tmp.previewImageWrapper,
      accessible: false,
      children: null,
    };
    const obj9 = { style: tmp.previewImage, children: null };
    const tmp2Result = tmp2(6876);
    const obj10 = { imageBackground: tmp19, aspectRatio: 1.7777777777777777 };
    obj9.children = closure_25(tmp2(20532), obj10);
    const items7 = [closure_25(tmp2(6876), obj9)];
    const obj11 = { style: tmp.joinButtonWrapper, children: null };
    const tmp2Result3 = tmp2(6876);
    const obj12 = {
      text: null,
      size: "sm",
      iconPosition: "start",
      variant: "primary-overlay",
      icon: null,
      onPress: null,
    };
    const intl2 = tmp4(1114).intl;
    const obj13 = { name: first.name };
    obj12.text = intl2.formatToPlainString(tmp4(1114).t["YV/hE8"], obj13);
    const iconURL = first.getIconURL(20);
    const obj14 = { variant: "entity", source: null };
    class VoicePanelPreJoinContentTsx1 {
      constructor() {
        return closure_0.get().width;
      }
    }
    tmp27[0] = iconURL;
    obj14.source = tmp27;
    obj12.icon = closure_25(tmp4(5939).Button.Icon, obj14);
    obj12.onPress = callback;
    obj11.children = closure_25(tmp4(5939).Button, obj12);
    items7[1] = closure_25(tmp2(6876), obj11);
    obj8.children = items7;
    items6[1] = closure_26(tmp4(7031).PressableOpacity, obj8);
    obj5.children = items6;
    tmp21Result = closure_26(tmp2Result, obj5);
    const tmp2Result4 = tmp2(6876);
  }
  return tmp21Result;
}
function RoomMembersSection(title) {
  ({ members: require, channelId: importDefault, guildId: dependencyMap } = title);
  return closure_25(FormComponents.VoicePanelFormSection, {
    title: title.title,
    hasIcons: true,
    children: (() => {
      items = [];
      const iter = dependencyMap[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp3 = nextResult;
        let user = UserStore.getUser(nextResult);
        let tmp6 = user;
        if (null != user) {
          let obj = { user: null, channelId: null, guildId: null, nick: null };
          obj.user = tmp6;
          obj.channelId = channelId;
          obj.guildId = guildId;
          let obj2 = NicknameUtilsDefault;
          obj.nick = obj2.getName(guildId, channelId, tmp6);
          let arr = items.push(closure_2_25(FormComponents.MemberRowItem, obj, tmp3));
        }
        continue;
      }
      return items;
    })(),
  });
}
function RoomMembers(members) {
  members = members.members;
  ({ streamingMembers, blockedMembers } = members);
  const ignoredMembers = members.ignoredMembers;
  let first;
  const context = first.useContext(blockedMembers(ignoredMembers[25]));
  const channelId = context.channelId;
  const guildId = context.guildId;
  const tmp3 = guildId(first.useState(20), 2);
  first = tmp3[0];
  closure_6 = tmp3[1];
  const sum = blockedMembers.size + ignoredMembers.size;
  const diff = members.length - sum;
  let tmp9 = sum > 0;
  if (tmp9) {
    const obj = { channelId, blockedUserIds: blockedMembers, ignoredUserIds: ignoredMembers };
    tmp9 = closure_25(closure_34, obj);
  }
  const children = [
    tmp9,
    streamingMembers.map((item) => {
      [tmp, tmp2] = item;
      return closure_2_25(StreamPreview, { channelId, voiceState: tmp, stream: tmp2 }, tmp2.ownerId);
    }),
    ,
    ,
  ];
  let tmp12 = blockedMembers.size > 0;
  if (tmp12) {
    let obj2 = { title: null, members: null, channelId: null, guildId: null };
    const intl = members(tmp[34]).intl;
    let obj3 = { n: blockedMembers.size };
    obj2.title = intl.formatToPlainString(members(tmp[34]).t.pGJ1Qy, obj3);
    obj2.members = blockedMembers;
    obj2.channelId = channelId;
    obj2.guildId = guildId;
    tmp12 = closure_25(RoomMembersSection, obj2);
  }
  children[2] = tmp12;
  let tmp16 = ignoredMembers.size > 0;
  if (tmp16) {
    const obj4 = { title: null, members: null, channelId: null, guildId: null };
    const intl2 = members(tmp[34]).intl;
    const obj5 = { n: ignoredMembers.size };
    obj4.title = intl2.formatToPlainString(members(tmp[34]).t["/pXOCN"], obj5);
    obj4.members = ignoredMembers;
    obj4.channelId = channelId;
    obj4.guildId = guildId;
    tmp16 = closure_25(RoomMembersSection, obj4);
  }
  children[3] = tmp16;
  let tmp7Result = diff > 0;
  if (tmp7Result) {
    if (0 === sum) {
      const intl4 = tmp21(tmp[34]).intl;
      const obj6 = { n: members.length };
      let formatToPlainStringResult = intl4.formatToPlainString(tmp21(tmp[34]).t.vloEU7, obj6);
    } else {
      const intl3 = tmp21(tmp[34]).intl;
      const obj7 = { n: diff };
      formatToPlainStringResult = intl3.formatToPlainString(tmp21(tmp[34]).t.R0h4pE, obj7);
    }
    const obj8 = { hasIcons: true, title: formatToPlainStringResult, children: null };
    const items1 = [
      (() => {
        items = [];
        for (const item10007 of members) {
          if (items.length >= first) {
            obj.return();
            break;
          } else {
            let hasItem = blockedMembers.has(item10007.user.id);
            if (!hasItem) {
              hasItem = ignoredMembers.has(item10007.user.id);
            }
            if (!hasItem) {
              let obj2 = { user: item10007.user, channelId, guildId, nick: null, showGameActivity: true };
              let obj3 = NicknameUtilsDefault;
              obj2.nick = obj3.getName(guildId, channelId, item10007.user);
              let arr = items.push(closure_2_25(FormComponents.MemberRowItem, obj2, item10007.user.id));
            }
            continue;
          }
          return items;
        }
      })(),
    ];
    let tmp23 = diff > first;
    if (tmp23) {
      const obj9 = { label: null, onPress: null };
      const intl5 = tmp21(tmp[34]).intl;
      obj9.label = intl5.string(tmp21(tmp[34]).t.F4MCUO);
      obj9.onPress = function onPress() {
        return closure_6(first + 20);
      };
      tmp23 = closure_25(tmp21(tmp[53]).TableRow, obj9);
    }
    items1[1] = tmp23;
    obj8.children = items1;
    tmp7Result = closure_26(members(tmp[51]).VoicePanelFormSection, obj8);
  }
  children[4] = tmp7Result;
  return closure_26(closure_27, { children });
}
function PreJoinTransitioner(arg0) {
  ({ transitionState, transitionCleanUp } = arg0);
  const merged = Object.assign(arg0, Object.assign({ transitionState: 0, transitionCleanUp: 0 }));
  const context = noop.useContext(VoicePanelStateContextDefault);
  ({ windowDimensions, controlsSpecs, safeArea, useReducedMotion } = context);
  const tmp2 = closure_28();
  items = [
    closure_40,
    windowDimensions,
    roundToNearestPixelDefault,
    controlsSpecs,
    safeArea,
    preJoinContentSize(5936).withSpring,
    transitionState,
    preJoinContentSize(5431).TransitionStates.YEETED,
    preJoinContentSize(5942).Reanimated3DefaultSpringConfig,
    preJoinContentSize(1662).interpolate,
    useReducedMotion,
    MODE_CHANGE_PHYSICS,
    closure_39,
    preJoinContentSize(1715).scheduleOnRN,
    transitionCleanUp,
  ];
  preJoinContentSize = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  c4 = undefined;
  noop = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items;
  class VoicePanelPreJoinContentTsx4 {
    constructor() {
      height = preJoinContentSize.get().height;
      obj = { paddingBottom: null, opacity: null, transform: null };
      diff = height - closure_1(0.8 * height);
      sum = diff + closure_2.get().height;
      obj.paddingBottom = sum + closure_3.get().bottom;
      tmp3 = closure_4;
      tmp4 = closure_5;
      tmp5 = closure_6;
      num = 1;
      num2 = 1;
      if (closure_5 === closure_6) {
        num2 = 0;
      }
      obj.opacity = tmp3(num2, closure_7);
      tmp6 = closure_8;
      if (closure_9.get()) {
        num = 0;
      }
      tmp6Result = tmp6(num, [0, 1], [0, 400]);
      tmp8 = closure_10;
      items = [, , , ,];
      items[0] = closure_11;
      items[1] = tmp4;
      items[2] = tmp5;
      items[3] = closure_12;
      items[4] = closure_13;
      closure_0 = undefined;
      closure_1 = undefined;
      closure_2 = undefined;
      closure_3 = undefined;
      [tmp9, tmp10, tmp11, tmp12, tmp13] = items;
      obj1 = { translateY: null };
      class VoicePanelPreJoinContentTsx3 {
        constructor() {
          flag = arg0;
          if (arg0 === undefined) {
            flag = false;
          }
          if (flag) {
            tmp = closure_0;
            tmp2 = closure_1;
            flag = closure_0 === closure_1;
          }
          if (flag) {
            tmp3 = closure_2;
            tmp4 = closure_3;
            tmp5 = closure_2(closure_3);
          }
          return;
        }
      }
      items1 = [, , ,];
      items1[0] = tmp10;
      items1[1] = tmp11;
      items1[2] = tmp12;
      items1[3] = tmp13;
      VoicePanelPreJoinContentTsx3.__closure = items1;
      VoicePanelPreJoinContentTsx3.__workletHash = 16090134478636;
      VoicePanelPreJoinContentTsx3.__initData = tmp9;
      obj1.translateY = tmp3(tmp6Result, tmp8, "respect-motion-settings", VoicePanelPreJoinContentTsx3);
      items2 = [];
      items2[0] = obj1;
      obj.transform = items2;
      return obj;
    }
  }
  let items1 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20];
  VoicePanelPreJoinContentTsx4.__closure = items1;
  VoicePanelPreJoinContentTsx4.__workletHash = 16834140678724;
  VoicePanelPreJoinContentTsx4.__initData = tmp6;
  preJoinContentSize = undefined;
  const animatedStyle = preJoinContentSize(1662).useAnimatedStyle(VoicePanelPreJoinContentTsx4);
  preJoinContentSize = obj.useContext(tmp3(12116)).preJoinContentSize;
  let items2 = [preJoinContentSize];
  const callback = obj.useCallback((nativeEvent) => {
    const result = closure_0.set(roundToNearestPixelDefault(nativeEvent.nativeEvent.layout.height));
  }, items2);
  const obj3 = { style: animatedStyle, collapsable: false, children: null };
  const obj4 = { onLayout: callback, collapsable: false, style: tmp2.contentWrapper, children: null };
  let obj2 = preJoinContentSize(1662);
  const obj5 = {};
  const merged1 = Object.assign(merged);
  obj4.children = closure_25(closure_38, obj5);
  obj3.children = closure_25(NativeViewDefault, obj4);
  return closure_25(_modDef1662.View, obj3);
}
function renderItem(arg0, arg1, transitionState, transitionCleanUp) {
  const merged = Object.assign(arg1);
  return closure_1_25(PreJoinTransitioner, { transitionState, transitionCleanUp }, arg0);
}
function RemoteControlsDrawerHost(channelId) {
  channelId = channelId.channelId;
  _require = channelId;
  items = [ChannelStore];
  const items1 = [channelId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ChannelStore.getChannel(closure_0),
    items1,
  );
  const preJoinContentSize = noop.useContext(VoicePanelStateContextDefault).preJoinContentSize;
  closure_129_0 = preJoinContentSize;
  const items2 = [preJoinContentSize];
  const callback = noop.useCallback((nativeEvent) => {
    const result = closure_0.set(roundToNearestPixelDefault(nativeEvent.nativeEvent.layout.height));
  }, items2);
  const tmp6 = useControlsLockDefault();
  _require = tmp6;
  const items3 = [tmp6];
  const effect = noop.useEffect(() => {
    closure_0.lock();
    return () => closure_1_0.unlock();
  }, items3);
  let tmp8 = null;
  if (null != stateFromStores) {
    const obj2 = { onLayout: callback, collapsable: false, children: null };
    const obj3 = { channel: stateFromStores, sessionId: channelId.sessionId };
    obj2.children = closure_25(require("CallTransferRemoteControls").CallTransferRemoteControls, obj3);
    tmp8 = closure_25(NativeViewDefault, obj2);
    const tmp4Result = NativeViewDefault;
  }
  return tmp8;
}
function VoicePanelPreJoinTransitions() {
  const context = noop.useContext(guildId(12116));
  const channelId = context.channelId;
  guildId = context.guildId;
  const tmp2 = guildId(19305)(channelId);
  dependencyMap = tmp2;
  items = [
    SortedVoiceStateStore,
    VoiceChannelBlockedUserStore,
    EmbeddedActivitiesStore,
    MediaEngineStore,
    ApplicationStreamingStore,
  ];
  let items1 = [tmp2, channelId, guildId];
  const stateFromStores = channelId(504).useStateFromStores(
    items,
    () => {
      if (!closure_2) {
        voiceStatesForChannelAlt = voiceStatesForChannelAlt.getVoiceStatesForChannelAlt(tmp2, guildId);
        const blockedUsersForVoiceChannel = authStore.getBlockedUsersForVoiceChannel(tmp2);
        const ignoredUsersForVoiceChannel = authStore.getIgnoredUsersForVoiceChannel(tmp2);
        embeddedActivitiesForChannel = embeddedActivitiesForChannel.getEmbeddedActivitiesForChannel(tmp2);
        const obj = {
          members: voiceStatesForChannelAlt,
          activities: embeddedActivitiesForChannel,
          streamingMembers: (() => {
            items = [];
            if (MediaEngineStore.supports(Features.VIDEO)) {
              const iter = voiceStatesForChannelAlt[Symbol.iterator]();
              const nextResult = iter.next();
              while (iter !== undefined) {
                let tmp7 = nextResult;
                if (nextResult.voiceState.selfStream) {
                  let streamForUser = ApplicationStreamingStore.getStreamForUser(tmp7.user.id, guildId);
                  if (null != streamForUser) {
                    let items1 = [tmp7];
                    items1[1] = tmp12;
                    let arr = items.push(items1);
                  }
                }
                continue;
              }
              return items;
            } else {
              return items;
            }
          })(),
          blockedMembers: blockedUsersForVoiceChannel,
          ignoredMembers: ignoredUsersForVoiceChannel,
        };
        return obj;
      }
    },
    items1,
    channelId(20548).areVoicePanelPreJoinContentPropsEqual,
  );
  return closure_25(channelId(5431).TransitionItem, { item: stateFromStores, renderItem });
}
const StyleSheet = fn(17).StyleSheet;
const MODE_CHANGE_PHYSICS = fn(12117).MODE_CHANGE_PHYSICS;
const EDGE_GUTTER = fn(12120).EDGE_GUTTER;
const Constants = fn(1071);
({ AnalyticEvents: closure_20, AnalyticsSections: closure_21, Permissions: closure_22 } = Constants);
const constants4 = fn(16174).VoiceChannelWarningSurfaces;
const Features = fn(5602).Features;
const jsxProd = fn(21);
({ jsx: closure_25, jsxs: closure_26, Fragment: closure_27 } = jsxProd);
const createStyles = fn(5398);
let obj = {
  contentWrapper: {
    paddingTop: EDGE_GUTTER + fn(12123).BASE_VOICE_PANEL_HEADER_HEIGHT + EDGE_GUTTER,
    gap: 24,
    paddingBottom: 16,
  },
  channelInfoWrapper: { paddingHorizontal: 16 },
  subheading: { textAlign: "center", paddingTop: 16, paddingBottom: 16 },
  previewImageWrapper: null,
  previewImage: null,
  activityInfoWrapper: null,
  activityInfoHeader: null,
  joinButtonWrapper: null,
  optInChannelsContainer: null,
  blockedMemberWarning: null,
  consolePreJoinPadding: null,
};
let obj3 = {
  paddingTop: EDGE_GUTTER + fn(12123).BASE_VOICE_PANEL_HEADER_HEIGHT + EDGE_GUTTER,
  gap: 24,
  paddingBottom: 16,
};
obj.previewImageWrapper = {
  position: "relative",
  width: "100%",
  aspectRatio: 1.7777777777777777,
  borderRadius: nativeDefault.radii.lg,
  overflow: "hidden",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BLACK,
};
let obj5 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj5.opacity = 0.5;
obj.previewImage = obj5;
obj.activityInfoWrapper = { paddingHorizontal: 16 };
obj.activityInfoHeader = { marginBottom: 8 };
let obj6 = {};
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj6.display = "flex";
obj6.alignItems = "center";
obj6.justifyContent = "center";
obj.joinButtonWrapper = obj6;
obj.optInChannelsContainer = { marginHorizontal: 16 };
let obj4 = {
  position: "relative",
  width: "100%",
  aspectRatio: 1.7777777777777777,
  borderRadius: nativeDefault.radii.lg,
  overflow: "hidden",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BLACK,
};
obj.blockedMemberWarning = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  padding: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.xs,
  borderColor: nativeDefault.colors.ICON_FEEDBACK_WARNING,
  borderWidth: 1,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING,
  marginHorizontal: nativeDefault.space.PX_16,
};
obj.consolePreJoinPadding = { height: 36 };
let closure_28 = createStyles.createStyles(obj);
let closure_30 = noop.memo(function ChannelInfo(hasMembers) {
  const tmp = closure_28();
  let tmp2 = null;
  if (!hasMembers.hasMembers) {
    const obj = { style: tmp.channelInfoWrapper, children: null };
    const obj2 = { variant: "body-sm/medium", color: "text-default", style: tmp.subheading, children: null };
    const intl = util.intl;
    obj2.children = intl.string(util.t.sS2J0G);
    obj.children = closure_1_25(Text_Text.Text, obj2);
    tmp2 = closure_1_25(NativeViewDefault, obj);
  }
  return tmp2;
});
let closure_31 = {
  code: "(function VoicePanelPreJoinContentTsx1(){let[windowDimensions]=this.__closure;return windowDimensions.get().width;})",
};
let closure_32 = {
  code: "(function VoicePanelPreJoinContentTsx2(width,previous){let[scheduleOnRN,setActivityPreviewWidth,EDGE_GUTTER]=this.__closure;if(width===previous)return;scheduleOnRN(setActivityPreviewWidth,width-(EDGE_GUTTER+16)*2);})",
};
let closure_34 = noop.memo(function BlockedMembersWarning(blockedUserIds) {
  blockedUserIds = blockedUserIds.blockedUserIds;
  ({ channelId, ignoredUserIds } = blockedUserIds);
  const obj = { name: null, properties: null };
  const tmp = closure_28();
  obj.name = discord_common_AnalyticsUtils.ImpressionNames.VOICE_CHANNEL_BLOCKED_USER_WARNING;
  const tmp4 = useTrackImpressionDefault;
  obj.properties = {
    channel_id: channelId,
    blocked_user_ids: Array.from(blockedUserIds),
    warning_surface: constants4.PRE_JOIN_SHEET,
  };
  tmp4(obj);
  const size = ignoredUserIds.size;
  const size2 = blockedUserIds.size;
  const intl = util.intl;
  const stringResult = intl.string(util.t.CjrALd);
  if (size2 > 0) {
    if (size > 0) {
      const intl4 = util.intl;
      let stringResult1 = intl4.string(util.t.MpRfpC);
    }
    const obj3 = { style: tmp.blockedMemberWarning, children: null };
    items = [closure_1_25(CircleErrorIcon.CircleErrorIcon, { color: "text-feedback-warning" })];
    const obj4 = {
      variant: "body-sm/semibold",
      color: "interactive-text-active",
      style: { flexShrink: 1 },
      children: null,
    };
    const items1 = [stringResult1, " "];
    let tmp11Result = null;
    if (null != stringResult) {
      const obj5 = { variant: "heading-xs/semibold", children: stringResult };
      tmp11Result = closure_1_25(Text_Text.Text, obj5);
    }
    items1[2] = tmp11Result;
    obj4.children = items1;
    items[1] = closure_1_26(Text_Text.Text, obj4);
    obj3.children = items;
    return closure_1_26(NativeViewDefault, obj3);
  }
  if (size > 0) {
    const intl3 = util.intl;
    const obj6 = { n: size };
    stringResult1 = intl3.format(util.t.u9trAZ, obj6);
  } else {
    const intl2 = util.intl;
    const obj7 = { n: size2 };
    stringResult1 = intl2.format(util.t["6X29zb"], obj7);
  }
  const obj2 = {
    channel_id: channelId,
    blocked_user_ids: Array.from(blockedUserIds),
    warning_surface: constants4.PRE_JOIN_SHEET,
  };
});
let closure_37 = noop.memo(function ConsoleConnectionPadding(channelId) {
  channelId = channelId.channelId;
  const tmp = closure_28();
  items = [AuthenticationStore, GameConsoleStore, VoiceStateStore, SessionsStore];
  const items1 = [channelId];
  let tmp3 = null;
  if (
    obj.useStateFromStores(
      items,
      () => {
        const id = AuthenticationStore.getId();
        const voiceStateForSession = VoiceStateStore.getVoiceStateForSession(id, GameConsoleStore.getRemoteSessionId());
        const awaitingRemoteSessionInfo = GameConsoleStore.getAwaitingRemoteSessionInfo();
        channelId = undefined;
        if (awaitingRemoteSessionInfo != null) {
          channelId = awaitingRemoteSessionInfo.channelId;
        }
        let tmp6 = channelId === channelId;
        if (!tmp6) {
          let channelId1;
          if (voiceStateForSession != null) {
            channelId1 = voiceStateForSession.channelId;
          }
          let tmp8 = channelId1 === tmp5;
          if (tmp8) {
            let str;
            if (voiceStateForSession != null) {
              str = voiceStateForSession.sessionId;
            }
            if (str == null) {
              str = "";
            }
            tmp8 = null != SessionsStore.getSessionById(str);
          }
          tmp6 = tmp8;
        }
        return tmp6;
      },
      items1,
    )
  ) {
    const obj2 = { style: tmp.consolePreJoinPadding };
    tmp3 = closure_25(NativeViewDefault, obj2);
  }
  return tmp3;
});
let closure_38 = noop.memo(function VoicePanelPreJoinContentInner(members) {
  members = members.members;
  _require = members;
  const blockedMembers = members.blockedMembers;
  const ignoredMembers = members.ignoredMembers;
  const activities = members.activities;
  let analyticsLocations;
  const context = analyticsLocations.useContext(blockedMembers(ignoredMembers[25]));
  const channelId = context.channelId;
  const guildId = context.guildId;
  const tmp = closure_28();
  items = [ChannelStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const obj = require("initialize");
  const tmp6 = blockedMembers(ignoredMembers[56])(stateFromStores);
  analyticsLocations = blockedMembers(ignoredMembers[57])(
    blockedMembers(ignoredMembers[58]).VOICE_PANEL_PRE_JOIN,
  ).analyticsLocations;
  const items1 = [channelId, guildId, analyticsLocations];
  const effect = analyticsLocations.useEffect(() => {
    AnalyticsUtilsDefault.track(constants.VIEW_VOICE_CHANNEL, {
      guild_id: guildId,
      channel_id: channelId,
      location_stack: analyticsLocations,
    });
  }, items1);
  const items2 = [members, blockedMembers, ignoredMembers];
  const memo = analyticsLocations.useMemo(
    () =>
      closure_0.filter((user) => {
        const hasItem = set.has(user.user.id);
        let tmp2 = !hasItem;
        if (!hasItem) {
          tmp2 = !set2.has(user.user.id);
        }
        return tmp2;
      }),
    items2,
  );
  const tmp10 = blockedMembers(ignoredMembers[55])();
  _require = tmp10;
  const items3 = [tmp10];
  const effect1 = analyticsLocations.useEffect(() => {
    closure_0.lock();
    return () => closure_1_0.unlock();
  }, items3);
  const items4 = [closure_25(closure_30, { hasMembers: members.length > 0 }), , , , ,];
  let tmp14Result = null;
  if (tmp6) {
    const obj3 = { style: tmp.optInChannelsContainer, channel: stateFromStores, analyticsSection: constants2.CHANNEL };
    tmp14Result = closure_25(tmp2(tmp3[60]), obj3);
  }
  items4[1] = tmp14Result;
  items4[2] = activities.map((activity) =>
    closure_2_25(ActivityInfo, { activity, analyticsLocations }, activity.launchId),
  );
  let tmp14Result3 = members.length > 0 || blockedMembers.size > 0 || ignoredMembers.size > 0;
  if (tmp14Result3) {
    const obj4 = { members, streamingMembers: members.streamingMembers, blockedMembers, ignoredMembers };
    tmp14Result3 = closure_25(RoomMembers, obj4);
  }
  items4[3] = tmp14Result3;
  let tmp14Result4 = null != guildId;
  if (tmp14Result4) {
    const obj5 = { members: memo, guildId };
    tmp14Result4 = closure_25(tmp2(tmp3[61]), obj5);
  }
  const obj6 = { children: null };
  items4[4] = tmp14Result4;
  items4[5] = closure_25(closure_37, { channelId });
  obj6.children = items4;
  return closure_26(closure_27, obj6);
});
let closure_39 = {
  code: "(function VoicePanelPreJoinContentTsx3(finished=false){let[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]=this.__closure;finished&&transitionState===workletTransitionStatesYeeted&&scheduleOnRN(transitionCleanUp);})",
};
let closure_40 = {
  code: "(function VoicePanelPreJoinContentTsx4(){let[windowDimensions,roundToNearestPixel,controlsSpecs,safeArea,withSpring,transitionState,workletTransitionStatesYeeted,Reanimated3DefaultSpringConfig,interpolate,useReducedMotion,MODE_CHANGE_PHYSICS,_worklet_16090134478636_init_data,scheduleOnRN,transitionCleanUp]=this.__closure;const{height:windowHeight}=windowDimensions.get();return{paddingBottom:windowHeight-roundToNearestPixel(windowHeight*0.8)+controlsSpecs.get().height+safeArea.get().bottom,opacity:withSpring(transitionState===workletTransitionStatesYeeted?0:1,Reanimated3DefaultSpringConfig),transform:[{translateY:withSpring(interpolate(!useReducedMotion.get()&&transitionState===workletTransitionStatesYeeted?1:0,[0,1],[0,400]),MODE_CHANGE_PHYSICS,'respect-motion-settings',function VoicePanelPreJoinContentTsx3Factory([_worklet_16090134478636_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]){const VoicePanelPreJoinContentTsx3=function(finished=false){finished&&transitionState===workletTransitionStatesYeeted&&scheduleOnRN(transitionCleanUp);};VoicePanelPreJoinContentTsx3.__closure=[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp];VoicePanelPreJoinContentTsx3.__workletHash=16090134478636;VoicePanelPreJoinContentTsx3.__initData=_worklet_16090134478636_init_data;return VoicePanelPreJoinContentTsx3;}([_worklet_16090134478636_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]))}]};})",
};
let obj7 = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  padding: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.xs,
  borderColor: nativeDefault.colors.ICON_FEEDBACK_WARNING,
  borderWidth: 1,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING,
  marginHorizontal: nativeDefault.space.PX_16,
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/prejoin/VoicePanelPreJoinContent.tsx");

export default noop.memo(function VoicePanelPreJoinWrapper() {
  const channelId = noop.useContext(VoicePanelStateContextDefault).channelId;
  const remoteControlsSessionId = CallTransferDockedCall.useRemoteControlsSessionId(channelId);
  if (null != remoteControlsSessionId) {
    const obj2 = { channelId, sessionId: remoteControlsSessionId };
    let tmp4 = closure_1_25(RemoteControlsDrawerHost, obj2);
  } else {
    tmp4 = closure_1_25(VoicePanelPreJoinTransitions, {});
  }
  return tmp4;
});
