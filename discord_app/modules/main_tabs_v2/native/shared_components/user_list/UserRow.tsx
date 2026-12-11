// discord_app/modules/main_tabs_v2/native/shared_components/user_list/UserRow.tsx
import initialize from "../../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import native from "../../../../../design/void/native.tsx";
import asyncRequireImpl from "../../../../../../_runtime/02125_asyncRequireImpl.js";
import utils_StringUtils from "../../../../../../discord_common/js/shared/utils/StringUtils.tsx";
import UserUtils from "../../../../../utils/UserUtils.tsx";
import Text_Text from "../../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../../design/components/Button/native/Button.native.tsx";
import ToastUtils from "../../../../toast/native/ToastUtils.tsx";
import ChatIcon from "../../../../../design/components/Icon/native/redesign/generated/ChatIcon.tsx";
import CheckmarkLargeIcon from "../../../../../design/components/Icon/native/redesign/generated/CheckmarkLargeIcon.tsx";
import ChannelActionCreatorsDefault from "../../../../../actions/ChannelActionCreators.tsx";
import RelationshipActionCreatorsDefault from "../../../../../actions/RelationshipActionCreators.tsx";
import PhoneCallIcon from "../../../../../design/components/Icon/native/redesign/generated/PhoneCallIcon.tsx";
import FriendSuggestionActionCreatorsDefault from "../../../../friend_suggestions/FriendSuggestionActionCreators.tsx";
import BoostGemIcon from "../../../../../design/components/Icon/native/redesign/generated/BoostGemIcon.tsx";
import PeopleUtilsDefault from "../../../../people/PeopleUtils.tsx";
import GameRelationshipActionCreatorsDefault from "../../../../game_relationships/GameRelationshipActionCreators.tsx";
import ActivityStatusDefault from "../../../../activity_status/native/ActivityStatus.tsx";
import ActionButtonDefault from "../../../../../components_native/common/ActionButton.tsx";
import XLargeIcon from "../../../../../design/components/Icon/native/redesign/generated/XLargeIcon.tsx";
import CrownIcon from "../../../../../design/components/Icon/native/redesign/generated/CrownIcon.tsx";
import asyncGeneratorStep from "../../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../../a11y/AccessibilityStore.tsx";
import ApplicationStore from "../../../../applications/ApplicationStore.tsx";
import FriendSuggestionStore from "../../../../friend_suggestions/FriendSuggestionStore.tsx";
import ChannelStore from "../../../../../stores/ChannelStore.tsx";
import PresenceStore from "../../../../../stores/PresenceStore.tsx";
import RelationshipStore from "../../../../../stores/RelationshipStore.tsx";

const UserUtilsDefault = UserUtils;

require = fn;
function handleCall() {
  const self = this;
  const apply = closure_25.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_25 = async function _handleCall(arg0) {
  let id = arg0;
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_2 = tmp3;
            closure_1 = tmp5;
            closure_129_0 = id;
            closure_129_1 = undefined;
            let channel;
            closure_129_3 = undefined;
            let onPress;
            c4 = 1;
            c5 = 2;
            c6 = 1;
            const obj5 = { value: ChannelActionCreatorsDefault.ensurePrivateChannel(id.id), done: false };
            return obj5;
          }
        } else {
          if (1 === tmp8) {
            c4 = 0;
            closure_129_5 = closure_3;
            let code;
            if (closure_129_5 != null) {
              const body = closure_129_5.body;
              if (body != null) {
                code = body.code;
              }
            }
            if (code === closure_130_13.QUARANTINED) {
              closure_130_1(closure_130_2[18])();
            }
            const result = closure_130_0(closure_130_2[19]).presentPrivateChannelOpenFailed(closure_129_5);
            c6 = 3;
            const obj6 = closure_130_0(closure_130_2[19]);
          } else {
            if (2 === tmp8) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                c6 = 3;
                const obj8 = { value, done: true };
                return obj8;
              } else {
                closure_129_1 = value;
                channel = closure_130_9.getChannel(closure_129_1);
              }
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              obj = { value, done: true };
              return obj;
            }
            c4 = 0;
          }
          closure_130_1(closure_130_2[16])(channel.isPrivate(), "must be a DM");
          closure_129_3 = closure_130_1(closure_130_2[17])(channel, false);
          onPress = closure_129_3.onPress;
          if (!closure_129_3.inCall) {
            onPress();
          }
          const tmp13 = closure_130_1(closure_130_2[16]);
          const obj9 = { recipientIds: closure_129_0.id };
          c5 = 3;
          c6 = 1;
          const obj10 = { value: closure_130_1(closure_130_2[15]).openPrivateChannel(obj9), done: false };
          return obj10;
        }
      } catch (tmp48) {
        closure_3 = tmp48;
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp48;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
};
function UserRowSubLabel(arg0) {
  ({ user, type, applicationId: require } = arg0);
  ({ animate, isGameRelationship, guildId } = arg0);
  let gameIcon = closure_22();
  items = [ApplicationStore];
  const stateFromStores = initialize.useStateFromStores(items, () => ApplicationStore.getApplication(require));
  if (type !== constants.PENDING_INCOMING) {
    if (type !== constants.SUGGESTION) {
      if (type !== constants.PENDING_OUTGOING) {
        const obj2 = { userId: user.id, guildId, textStyle: gameIcon.activityText, animate };
        return closure_16(ActivityStatusDefault, obj2);
      }
    }
  }
  if (!isGameRelationship) {
    const obj3 = { lineClamp: 1, variant: "body-xs/medium", color: "text-muted", children: UserUtils.getUserTag(user) };
    closure_16(Text_Text.Text, obj3);
    const tmpResult = UserUtils;
  }
  if (null == stateFromStores) {
    const obj4 = { style: null };
    gameIcon = gameIcon.gameIcon;
    obj4.style = gameIcon;
    closure_16(View, obj4);
  } else {
    const obj5 = { style: gameIcon.gameContainer, children: null };
    const obj6 = { style: gameIcon.gameIcon, resizeMode: "contain", source: null, disableColor: true };
    let str = stateFromStores.getIconURL(16);
    if (str == null) {
      str = "";
    }
    const obj7 = { uri: str };
    obj6.source = obj7;
    const items1 = [closure_16(native.Icon, obj6, stateFromStores.id)];
    const obj8 = { lineClamp: 1, variant: "body-xs/medium", color: "text-subtle", children: stateFromStores.name };
    items1[1] = closure_16(Text_Text.Text, obj8);
    obj5.children = items1;
    closure_17(View, obj5);
  }
}
const View = fn(17).View;
const UserRowModes = fn(9023).UserRowModes;
const Constants = fn(1071);
({ AbortCodes: map1, RelationshipTypes: closure_14, StatusTypes: closure_15 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_16, jsxs: closure_17, Fragment: closure_18 } = jsxProd);
const PlatformUtils = fn(1361);
if (PlatformUtils.isIOS()) {
  let obj = { lineHeight: "fileFinishedImporting" };
}
let closure_20 = {
  CALL: "call",
  MESSAGE: "message",
  ACCEPT: "accept",
  DECLINE: "decline",
  CANCEL: "cancel",
  ACCEPT_SUGGESTION: "accept-suggestion",
  IGNORE_SUGGESTION: "ignore-suggestion",
  TOGGLE: "toggle",
};
let createStyles = fn(5242);
let closure_21 = createStyles.createStyles({
  avatar: { flexShrink: 0, flexGrow: 0 },
  actions: { flexDirection: "row" },
  action: { marginLeft: 12, alignSelf: "center" },
  buttonWrapper: { marginLeft: 8 },
  labelContainer: { flexDirection: "row", alignItems: "center" },
  roleDot: { marginRight: 4, paddingTop: 0 },
  usernameLabelContainer: { display: "flex", flexDirection: "row", alignItems: "center", gap: 4 },
  usernameLabel: { display: "flex", flexShrink: 1 },
});
createStyles = fn(5242);
let obj3 = { activityText: { color: nativeDefault.colors.TEXT_SUBTLE }, gameContainer: null, gameIcon: null };
let obj6 = { color: nativeDefault.colors.TEXT_SUBTLE };
obj3.gameContainer = { flexDirection: "row", gap: 4, cornerRadius: nativeDefault.radii.xs };
obj3.gameIcon = { width: 14, height: 14 };
let closure_22 = createStyles.createStyles(obj3);
const Friends_v2 = "Friends_v2";
let obj7 = { flexDirection: "row", gap: 4, cornerRadius: nativeDefault.radii.xs };
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/shared_components/user_list/UserRow.tsx");

export default noop.memo(function UserRow(type) {
  type = type.type;
  const user = type.user;
  let NONE = type.mode;
  if (NONE === undefined) {
    NONE = trailing.NONE;
  }
  let flag = type.selected;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = type.disabled;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = type.isOwner;
  if (flag3 === undefined) {
    flag3 = false;
  }
  const onPress = type.onPress;
  const onLongPress = type.onLongPress;
  const handleMessage = type.handleMessage;
  ({ nickname: stateFromStores, usernameColor } = type);
  ({ roleColors, premiumSince } = type);
  const guildId = type.guildId;
  trailing = type.trailing;
  const subLabel = type.subLabel;
  const label = type.label;
  ({ accessibilityActions, onAccessibilityAction, applicationId } = type);
  let flag4 = type.isGameRelationship;
  if (flag4 === undefined) {
    flag4 = false;
  }
  let flag5 = type.isNameplatedRow;
  if (flag5 === undefined) {
    flag5 = false;
  }
  let flag6 = type.canShowDisplayNameStyles;
  if (flag6 === undefined) {
    flag6 = false;
  }
  let flag7 = type.canShowDisplayNameStylesFont;
  if (flag7 === undefined) {
    flag7 = false;
  }
  const merged = Object.assign(
    type,
    Object.assign({
      type: 0,
      user: 0,
      mode: 0,
      selected: 0,
      disabled: 0,
      isOwner: 0,
      onPress: 0,
      onLongPress: 0,
      handleMessage: 0,
      nickname: 0,
      usernameColor: 0,
      roleColors: 0,
      premiumSince: 0,
      guildId: 0,
      trailing: 0,
      subLabel: 0,
      label: 0,
      accessibilityActions: 0,
      onAccessibilityAction: 0,
      applicationId: 0,
      isGameRelationship: 0,
      isNameplatedRow: 0,
      canShowDisplayNameStyles: 0,
      canShowDisplayNameStylesFont: 0,
    }),
  );
  let isMobileOnline;
  let tmp3 = isMobileOnline();
  closure_17 = tmp3;
  const analyticsLocations = user(NONE[29])().analyticsLocations;
  items = [onLongPress];
  const stateFromStoresObject = type(NONE[24]).useStateFromStoresObject(items, () => ({
    useReducedMotion: onLongPress.useReducedMotion,
    roleStyle: onLongPress.roleStyle,
  }));
  const useReducedMotion = stateFromStoresObject.useReducedMotion;
  const roleStyle = stateFromStoresObject.roleStyle;
  obj = type(NONE[24]);
  let items1 = [premiumSince];
  const stateFromStoresObject1 = type(NONE[24]).useStateFromStoresObject(items1, () => ({
    isMobileOnline: PresenceStore.isMobileOnline(user.id),
    isVROnline: PresenceStore.isVROnline(user.id),
    status: PresenceStore.getStatus(user.id),
  }));
  isMobileOnline = stateFromStoresObject1.isMobileOnline;
  const isVROnline = stateFromStoresObject1.isVROnline;
  const status = stateFromStoresObject1.status;
  let obj2 = type(NONE[24]);
  let items2 = [guildId];
  stateFromStores = type(NONE[24]).useStateFromStores(items2, () => {
    let tmp = stateFromStores;
    if (stateFromStores == null) {
      let nickname = null;
      if (null == guildId) {
        nickname = RelationshipStore.getNickname(user.id);
      }
      tmp = nickname;
    }
    return tmp;
  });
  let obj3 = type(NONE[24]);
  const items3 = [stateFromStores];
  const stateFromStores1 = type(NONE[24]).useStateFromStores(items3, () =>
    FriendSuggestionStore.getSuggestion(user.id),
  );
  let obj4 = type(NONE[24]);
  const avatarDecoration = type(NONE[30]).useAvatarDecoration(user, guildId);
  const items4 = [user, onPress];
  const callback = flag3.useCallback(() => {
    if (onPress != null) {
      tmp(user);
    }
  }, items4);
  closure_26 = flag3.useRef(user);
  const items5 = [user];
  const effect = flag3.useEffect(() => {
    closure_26.current = user;
  }, items5);
  const items6 = [NONE, type, user, handleMessage, applicationId, tmp3];
  const memo = flag3.useMemo(() => {
    items = [];
    if (NONE !== UserRowModes.ACTIONS) {
      let obj2 = { accessibilityActions: items, actions: "isArray" };
      return obj2;
    } else {
      if (constants.PENDING_INCOMING === type) {
        let obj3 = { name: constants.DECLINE, label: null };
        const intl6 = util.intl;
        let obj4 = { name: UserUtilsDefault.getName(user) };
        obj3.label = intl6.formatToPlainString(util.t["C9Xe6+"], obj4);
        let obj5 = { name: constants.ACCEPT, label: null };
        const intl7 = util.intl;
        const obj7 = { name: null };
        obj7.name = UserUtilsDefault.getName(user);
        obj5.label = intl7.formatToPlainString(util.t["6p0yBo"], obj7);
        items.push(obj3, obj5);
        const obj8 = { style: closure_17.actions, children: null };
        const obj10 = {
          styles: closure_17.action,
          IconComponent: null,
          type: "neutral",
          onPress: null,
          accessibilityLabel: null,
        };
        obj10.IconComponent = XLargeIcon.XLargeIcon;
        obj10.onPress = function onPress() {
          const current = closure_1_26.current;
          if (null != applicationId) {
            const obj2 = { userId: current.id, applicationId: tmp };
            const result = user(NONE[21]).cancelGameFriendRequest(obj2);
            const obj4 = user(NONE[21]);
            const result1 = type(NONE[19]).presentGameFriendRequestIgnoredToast();
            const obj6 = type(NONE[19]);
          } else {
            const obj5 = { location: status };
            user(NONE[22]).cancelFriendRequest(current.id, obj5);
            obj = user(NONE[22]);
            const result2 = type(NONE[19]).presentFriendRequestIgnoredToast();
            const obj3 = type(NONE[19]);
          }
        };
        const intl8 = util.intl;
        const obj11 = { name: null };
        const tmp29 = ActionButtonDefault;
        obj11.name = UserUtilsDefault.getName(user);
        obj10.accessibilityLabel = intl8.formatToPlainString(util.t["C9Xe6+"], obj11);
        const items1 = [closure_2_16(tmp29, obj10)];
        const obj12 = {
          styles: closure_17.action,
          IconComponent: null,
          type: "positive",
          onPress: null,
          accessibilityLabel: null,
        };
        obj12.IconComponent = CheckmarkLargeIcon.CheckmarkLargeIcon;
        obj12.onPress = function onPress() {
          closure_0 = applicationId;
          let result = user(NONE[20]).maybeConfirmFriendRequestAccept({
            userId: closure_1_26.current.id,
            applicationId,
            location: status,
            onSuccess() {
              if (null != closure_0) {
                const result = type(5952).presentGameFriendRequestAcceptedToast();
                const obj2 = type(5952);
              } else {
                const result1 = type(5952).presentFriendRequestAcceptedToast();
                obj = type(5952);
              }
            },
          });
        };
        const intl9 = util.intl;
        const obj14 = { name: null };
        const tmp30 = ActionButtonDefault;
        obj14.name = UserUtilsDefault.getName(user);
        obj12.accessibilityLabel = intl9.formatToPlainString(util.t["6p0yBo"], obj14);
        items1[1] = closure_2_16(tmp30, obj12);
        obj8.children = items1;
        let tmp8 = closure_2_17(View, obj8);
      } else if (constants.PENDING_OUTGOING === type) {
        const obj15 = { name: constants.CANCEL, label: null };
        const intl4 = util.intl;
        const obj17 = { name: UserUtilsDefault.getName(user) };
        obj15.label = intl4.formatToPlainString(util.t.JFJ8Cg, obj17);
        items.push(obj15);
        const obj18 = { style: closure_17.actions, children: null };
        const obj20 = {
          styles: closure_17.action,
          IconComponent: null,
          type: "neutral",
          onPress: null,
          accessibilityLabel: null,
        };
        obj20.IconComponent = XLargeIcon.XLargeIcon;
        obj20.onPress = function onPress() {
          const current = closure_1_26.current;
          if (null != applicationId) {
            const obj2 = { userId: current.id, applicationId: tmp };
            const result = user(NONE[21]).cancelGameFriendRequest(obj2);
            const obj4 = user(NONE[21]);
            const result1 = type(NONE[19]).presentGameFriendRequestIgnoredToast();
            const obj6 = type(NONE[19]);
          } else {
            const obj5 = { location: status };
            user(NONE[22]).cancelFriendRequest(current.id, obj5);
            obj = user(NONE[22]);
            const result2 = type(NONE[19]).presentFriendRequestIgnoredToast();
            const obj3 = type(NONE[19]);
          }
        };
        const intl5 = util.intl;
        const obj21 = { name: null };
        const tmp18 = ActionButtonDefault;
        obj21.name = UserUtilsDefault.getName(user);
        obj20.accessibilityLabel = intl5.formatToPlainString(util.t.JFJ8Cg, obj21);
        obj18.children = closure_2_16(tmp18, obj20);
        tmp8 = closure_2_16(View, obj18);
      } else if (constants.SUGGESTION === type) {
        obj = { name: constants.ACCEPT_SUGGESTION, label: null };
        const intl = util.intl;
        obj.label = intl.string(util.t["ed99+i"]);
        const obj22 = { name: constants.IGNORE_SUGGESTION, label: null };
        const intl2 = util.intl;
        obj22.label = intl2.string(util.t["Tw3a/R"]);
        items.push(obj, obj22);
        const obj24 = { style: closure_17.actions, children: null };
        const obj25 = { style: closure_17.buttonWrapper, children: null };
        const obj27 = { variant: "secondary", size: "sm", text: null, onPress: null };
        const intl3 = util.intl;
        obj27.text = utils_StringUtils.truncateText(intl3.string(util.t.OYkgVk), 8);
        obj27.onPress = function onPress() {
          const obj2 = {
            userId: closure_1_26.current.id,
            context: { location: status },
            type: "IconComponent",
            fromFriendSuggestion: null,
          };
          user(NONE[22]).addRelationship(obj2);
          obj = user(NONE[22]);
          const obj3 = { location: status };
          const result = type(NONE[19]).presentAddedFriendToast();
        };
        obj25.children = closure_2_16(components_Button_Button.Button, obj27);
        obj24.children = closure_2_16(View, obj25);
        tmp8 = closure_2_16(View, obj24);
      } else {
        const FRIEND = constants.FRIEND;
        const obj28 = { name: constants.CALL, label: null };
        const intl10 = util.intl;
        const obj29 = { name: UserUtilsDefault.getName(user) };
        obj28.label = intl10.formatToPlainString(util.t.Q75ddl, obj29);
        const obj30 = { name: constants.MESSAGE, label: null };
        const intl11 = util.intl;
        const obj32 = { name: null };
        obj32.name = UserUtilsDefault.getName(user);
        obj30.label = intl11.formatToPlainString(util.t.zFfSFQ, obj32);
        items.push(obj28, obj30);
        const obj33 = { style: closure_17.actions, children: null };
        const obj35 = {
          styles: closure_17.action,
          IconComponent: null,
          type: "neutral",
          onPress: null,
          accessibilityLabel: null,
        };
        obj35.IconComponent = PhoneCallIcon.PhoneCallIcon;
        obj35.onPress = function onPress() {
          return stateFromStores1(closure_1_26.current);
        };
        const intl12 = util.intl;
        const obj36 = { name: null };
        const tmp43 = ActionButtonDefault;
        obj36.name = UserUtilsDefault.getName(user);
        obj35.accessibilityLabel = intl12.formatToPlainString(util.t.Q75ddl, obj36);
        const items2 = [closure_2_16(tmp43, obj35)];
        const obj37 = {
          styles: closure_17.action,
          IconComponent: null,
          type: "neutral",
          onPress: null,
          accessibilityLabel: null,
        };
        obj37.IconComponent = ChatIcon.ChatIcon;
        obj37.onPress = function onPress() {
          let tmpResult;
          if (handleMessage != null) {
            tmpResult = tmp(closure_1_26.current);
          }
          return tmpResult;
        };
        const intl13 = util.intl;
        const obj39 = { name: null };
        const tmp44 = ActionButtonDefault;
        obj39.name = UserUtilsDefault.getName(user);
        obj37.accessibilityLabel = intl13.formatToPlainString(util.t.zFfSFQ, obj39);
        items2[1] = closure_2_16(tmp44, obj37);
        obj33.children = items2;
        tmp8 = closure_2_17(View, obj33);
      }
      const obj40 = { accessibilityActions: items, actions: tmp8 };
      return obj40;
    }
  }, items6);
  const actions = memo.actions;
  const items7 = [user, handleMessage, applicationId];
  const items8 = [onLongPress, user, analyticsLocations];
  const callback1 = flag3.useCallback((nativeEvent) => {
    const actionName = nativeEvent.nativeEvent.actionName;
    if (constants.CALL === actionName) {
      return handleCall(user);
    } else if (constants.MESSAGE === actionName) {
      let tmp33Result;
      if (handleMessage != null) {
        tmp33Result = tmp33(user);
      }
      return tmp33Result;
    } else if (constants.ACCEPT === actionName) {
      closure_0 = applicationId;
      const obj3 = {
        userId: user.id,
        applicationId,
        location: Friends_v2,
        onSuccess() {
          if (null != closure_0) {
            const result = type(5952).presentGameFriendRequestAcceptedToast();
            const obj2 = type(5952);
          } else {
            const result1 = type(5952).presentFriendRequestAcceptedToast();
            obj = type(5952);
          }
        },
      };
      const result = PeopleUtilsDefault.maybeConfirmFriendRequestAccept(obj3);
    } else {
      if (constants.DECLINE !== actionName) {
        if (constants.CANCEL !== actionName) {
          if (constants.ACCEPT_SUGGESTION === actionName) {
            const obj4 = { userId: user.id, context: null, type: "IconComponent", fromFriendSuggestion: null };
            const obj7 = { location: Friends_v2 };
            obj4.context = obj7;
            RelationshipActionCreatorsDefault.addRelationship(obj4);
            const result1 = ToastUtils.presentAddedFriendToast();
          } else if (constants.IGNORE_SUGGESTION === actionName) {
            FriendSuggestionActionCreatorsDefault.ignore(user.id);
          }
        }
      }
      if (null != applicationId) {
        const obj10 = { userId: user.id, applicationId: tmp14 };
        const result2 = GameRelationshipActionCreatorsDefault.cancelGameFriendRequest(obj10);
        const result3 = ToastUtils.presentGameFriendRequestIgnoredToast();
      } else {
        const obj13 = { location: Friends_v2 };
        RelationshipActionCreatorsDefault.cancelFriendRequest(user.id, obj13);
        const result4 = ToastUtils.presentFriendRequestIgnoredToast();
      }
    }
  }, items7);
  const callback2 = flag3.useCallback(() => {
    if (null == onLongPress) {
      asyncRequireImpl(5813, dependencyMap.paths).then((result) =>
        result.default({ userId: localUser.id, localUser, sourceAnalyticsLocations }),
      );
      const promise = asyncRequireImpl(5813, dependencyMap.paths);
    } else {
      tmp(user);
    }
  }, items8);
  let obj5 = type(NONE[30]);
  const nameplate = type(NONE[41]).useNameplate({ user, guildId });
  const items9 = [usernameColor, roleStyle];
  const memo1 = flag3.useMemo(() => {
    let tmp2;
    if (null != usernameColor) {
      if ("username" === roleStyle) {
        obj = { color: tmp };
        tmp2 = obj;
      }
    }
    return tmp2;
  }, items9);
  const items10 = [tmp3.avatar, user, guildId, status, isMobileOnline, isVROnline, avatarDecoration];
  const items11 = [label, type, , ,];
  let name;
  const memo2 = flag3.useMemo(() => {
    obj = {
      style: closure_17.avatar,
      user,
      guildId,
      status: null,
      isMobileOnline: null,
      isVROnline: null,
      size: null,
      avatarDecoration: null,
      autoStatusCutout: true,
    };
    let tmp4 = null;
    if (constants2.OFFLINE !== status) {
      tmp4 = status;
    }
    obj.status = tmp4;
    obj.isMobileOnline = isMobileOnline;
    obj.isVROnline = isVROnline;
    obj.size = native.AvatarSizes.REFRESH_MEDIUM_32;
    obj.avatarDecoration = avatarDecoration;
    return closure_2_16(native.Avatar, obj);
  }, items10);
  if (stateFromStores1 != null) {
    name = stateFromStores1.name;
  }
  items11[2] = name;
  items11[3] = stateFromStores;
  items11[4] = user;
  const memo3 = flag3.useMemo(() => {
    if (undefined !== label) {
      return label;
    } else {
      let tmp = type;
      if (type !== constants.SUGGESTION) {
        let name = stateFromStores;
        if (stateFromStores == null) {
          name = UserUtilsDefault.getName(user);
        }
      } else {
        tmp = stateFromStores1;
        let name1;
        if (stateFromStores1 != null) {
          name1 = tmp.name;
        }
      }
      name = tmp.name;
    }
  }, items11);
  const items12 = [label, flag3, premiumSince];
  const items13 = [subLabel, user, type, useReducedMotion, flag4, guildId, applicationId];
  const memo4 = obj6.useMemo(() => {
    if (undefined === label) {
      let tmp5 = null;
      if (flag3) {
        obj = { size: "xs", color: nativeDefault.colors.TEXT_FEEDBACK_WARNING };
        tmp5 = closure_2_16(CrownIcon.CrownIcon, obj);
      }
      items = [tmp5];
      let tmp11 = null;
      if (null != premiumSince) {
        const obj2 = { size: "xs", color: nativeDefault.unsafe_rawColors.GUILD_BOOSTING_PINK };
        tmp11 = closure_2_16(BoostGemIcon.BoostGemIcon, obj2);
      }
      const obj3 = { children: null };
      items[1] = tmp11;
      obj3.children = items;
      return closure_2_17(collapsedCategories, obj3);
    }
  }, items12);
  const items14 = [trailing, flag2, NONE, actions];
  const memo5 = obj6.useMemo(() => {
    let tmp = subLabel;
    if (undefined === subLabel) {
      obj = { user, type, animate: !useReducedMotion, isGameRelationship: flag4, guildId, applicationId };
      tmp = closure_2_16(UserRowSubLabel, obj);
    }
    return tmp;
  }, items13);
  const memo6 = obj6.useMemo(() => {
    let tmp = trailing;
    if (null == trailing) {
      let tmp3 = null;
      if (!flag2) {
        let tmp6;
        if (NONE === UserRowModes.ACTIONS) {
          tmp6 = actions;
        }
        tmp3 = tmp6;
      }
      tmp = tmp3;
    }
    return tmp;
  }, items14);
  let tmp25 = tmp4(tmp5[44])(guildId, user.id);
  let obj7 = type(NONE[41]);
  const processColorStringsArray = type(NONE[45]).useProcessColorStringsArray(roleColors);
  if (tmp25) {
    tmp25 = "username" === roleStyle;
  }
  if (tmp25) {
    tmp25 = processColorStringsArray.length > 1;
  }
  const tmp26 = user(NONE[46])({ userId: user.id, guildId });
  let obj8 = { userId: user.id, guildId };
  const tmp6Result = type(NONE[45]);
  const displayNameStylesFont = type(NONE[47]).useDisplayNameStylesFont({ displayNameStyles: tmp26 });
  const tmp6Result4 = type(NONE[47]);
  const humanizeStatusResult = type(NONE[27]).humanizeStatus(status, { isMobile: isMobileOnline, isVR: isVROnline });
  let formatToPlainStringResult;
  if (typeof memo3 === "string") {
    if (null != humanizeStatusResult) {
      let intl = tmp6(tmp5[31]).intl;
      let obj9 = { label: memo3, status: humanizeStatusResult };
      formatToPlainStringResult = intl.formatToPlainString(tmp6(tmp5[31]).t["/6mw10"], obj9);
    }
  }
  let obj10 = { lineClamp: 1, variant: "body-md/semibold" };
  let obj11 = { style: tmp3.usernameLabelContainer, children: null };
  if (flag6) {
    if (null != tmp26) {
      if (null == guildId) {
        let obj12 = {
          userId: user.id,
          userName: memo3,
          style: null,
          defaultColor: "mobile-text-heading-primary",
          accessibilityLabel: null,
        };
        const items15 = [tmp3.usernameLabel, memo1];
        obj12.style = items15;
        obj12.accessibilityLabel = formatToPlainStringResult;
        const merged1 = Object.assign(obj10);
        let tmp32Result6 = flag4(tmp4(tmp5[48]), obj12);
        let tmp32 = flag4;
        const tmp4Result = tmp4(tmp5[48]);
      }
      const items16 = [tmp32Result6, memo4, ,];
      if (user.bot) {
        let obj13 = { verified: user.isVerifiedBot(), type: null };
        const tmp4Result2 = tmp4(tmp5[49]);
        obj13.type = tmp6(tmp5[50]).getBotTagTypeFromUser(user);
        let tmp32Result = tmp32(tmp4Result2, obj13);
        const tmp6Result6 = tmp6(tmp5[50]);
      } else {
        let obj14 = { userId: user.id };
        tmp32Result = tmp32(tmp4(tmp5[51]), obj14);
      }
      items16[2] = tmp32Result;
      let tmp32Result4 = null != guildId;
      if (tmp32Result4) {
        let obj15 = { guildId, userId: user.id };
        tmp32Result4 = tmp32(tmp4(tmp5[52]), obj15);
      }
      items16[3] = tmp32Result4;
      obj11.children = items16;
      const tmp30Result = tmp30(tmp31, obj11);
      let tmp45 = "dot" !== roleStyle;
      if (!tmp45) {
        tmp45 = null == usernameColor && null == roleColors;
        const tmp46 = null == usernameColor && null == roleColors;
      }
      let tmp30Result2 = tmp30Result;
      if (!tmp45) {
        let obj16 = { style: tmp3.labelContainer, children: null };
        if (usernameColor == null) {
          usernameColor = null;
        }
        let obj17 = { color: usernameColor, colors: null, containerStyles: null };
        if (roleColors == null) {
          roleColors = null;
        }
        obj17.colors = roleColors;
        obj17.containerStyles = tmp3.roleDot;
        const items17 = [tmp32(tmp6(tmp5[25]).RoleDot, obj17), tmp30Result];
        obj16.children = items17;
        tmp30Result2 = tmp30(tmp31, obj16);
      }
      let obj18 = {};
      const merged2 = Object.assign(merged);
      obj18.disabled = flag2;
      obj18.icon = memo2;
      obj18.onPress = callback;
      obj18.onLongPress = callback2;
      if (accessibilityActions == null) {
        accessibilityActions = memo.accessibilityActions;
      }
      obj18.accessibilityActions = accessibilityActions;
      if (onAccessibilityAction == null) {
        onAccessibilityAction = callback1;
      }
      obj18.onAccessibilityAction = onAccessibilityAction;
      obj18.label = tmp30Result2;
      obj18.subLabel = memo5;
      obj18.height = "100%";
      if (NONE === trailing.TOGGLE) {
        let obj19 = {};
        const merged3 = Object.assign(obj18);
        obj19.checked = flag;
        let tmp32Result5 = tmp32(tmp6(tmp5[53]).TableCheckboxRow, obj19);
      } else {
        if (null != nameplate) {
          if (flag5) {
            let obj20 = {};
            const merged4 = Object.assign(obj18);
            obj20.trailing = memo6;
            obj20.nameplate = nameplate;
            tmp32Result5 = tmp32(tmp6(tmp5[54]).UserNameplateRow, obj20);
          }
        }
        let obj21 = {};
        const merged5 = Object.assign(obj18);
        obj21.trailing = memo6;
        tmp32Result5 = tmp32(tmp6(tmp5[55]).TableRow, obj21);
      }
      return tmp32Result5;
    }
  }
  tmp32 = flag4;
  let tmp33;
  if (tmp25) {
    tmp33 = processColorStringsArray;
  }
  let obj22 = { gradientColors: tmp33, color: "mobile-text-heading-primary", style: null, accessibilityLabel: null };
  const items18 = [tmp3.usernameLabel, null != guildId && useReducedMotion, memo1];
  if (flag7) {
    flag7 = null != displayNameStylesFont;
  }
  if (flag7) {
    let obj23 = { fontFamily: displayNameStylesFont };
    flag7 = obj23;
  }
  items18[3] = flag7;
  obj22.style = items18;
  obj22.accessibilityLabel = formatToPlainStringResult;
  const merged6 = Object.assign(obj10);
  obj22.children = memo3;
  tmp32Result6 = tmp32(tmp6(tmp5[26]).Text, obj22);
});
