// discord_app/modules/user_profile/native/UserProfileContactButtons.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import RelationshipActionCreatorsDefault from "../../../actions/RelationshipActionCreators.tsx";
import navigateToLastChannelDefault from "../../main_tabs_v2/native/navigateToLastChannel.tsx";
import UserProfileAlertUtils from "UserProfileAlertUtils.tsx";
import ConfirmStartCall from "../../voice_calls/native/ConfirmStartCall.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";

const require = globalThis.__r;

require = fn;
function FlatFriendButton(label) {
  label = label.label;
  ({ icon, hasCustomProfileTheme, isPending } = label);
  const merged = Object.assign(label, Object.assign({ icon: 0, label: 0, hasCustomProfileTheme: 0, isPending: 0 }));
  if (false === isPending) {
    let str = "primary";
  } else {
    str = "secondary";
  }
  if ("primary" === str) {
    let CONTROL_SECONDARY_TEXT_DEFAULT = nativeDefault.colors.WHITE;
  } else {
    CONTROL_SECONDARY_TEXT_DEFAULT = nativeDefault.colors.CONTROL_SECONDARY_TEXT_DEFAULT;
  }
  const merged1 = Object.assign(merged);
  return metroImportDefault(components_Button_Button.Button, {
    text: label,
    icon: metroImportDefault(icon, { color: CONTROL_SECONDARY_TEXT_DEFAULT, size: "xs" }),
    accessibilityLabel: label,
    variant: str,
    size: "md",
    grow: true,
  });
}
function FriendRequestButton(user) {
  user = user.user;
  let newestAnalyticsLocation = user.location;
  dependencyMap = undefined;
  let stateFromStores;
  let userDisplayName;
  ({ hasCustomProfileTheme, ButtonComponent } = user);
  const trackUserProfileAction = user(8899).useUserProfileAnalyticsContext().trackUserProfileAction;
  if (newestAnalyticsLocation == null) {
    newestAnalyticsLocation = trackUserProfileAction(7666)().newestAnalyticsLocation;
  }
  dependencyMap = { location: newestAnalyticsLocation };
  let obj = user(8899);
  const tmp = trackUserProfileAction;
  const gameFriendsForUser = user(15844).useGameFriendsForUser(user.id);
  const tmp3Result = user(15844);
  items = [RelationshipStore];
  stateFromStores = user(504).useStateFromStores(items, () => RelationshipStore.getRelationshipType(user.id));
  const tmp3Result2 = user(504);
  userDisplayName = tmp(5297).useName(user);
  if (stateFromStores !== RelationshipTypes.FRIEND) {
    if (stateFromStores !== RelationshipTypes.BLOCKED) {
      if (gameFriendsForUser.length > 0) {
        return null;
      } else if (stateFromStores === RelationshipTypes.PENDING_INCOMING) {
        return null;
      } else {
        if (stateFromStores === RelationshipTypes.PENDING_OUTGOING) {
          let UserPlusIcon = tmp3(15955).UserClockIcon;
        } else {
          UserPlusIcon = tmp3(5961).UserPlusIcon;
        }
        const intl = tmp3(1113).intl;
        const string = intl.string;
        const t = tmp3(1113).t;
        if (stateFromStores === RelationshipTypes.PENDING_OUTGOING) {
          let stringResult = string(t["fMm5q/"]);
        } else {
          stringResult = string(t["7815ae"]);
        }
        const intl2 = tmp3(1113).intl;
        const string2 = intl2.string;
        const t2 = tmp3(1113).t;
        if (stateFromStores === RelationshipTypes.PENDING_OUTGOING) {
          let string2Result = string2(t2.H0Ql7N);
        } else {
          string2Result = string2(t2.gc9aSx);
        }
        let obj2 = {
          icon: UserPlusIcon,
          label: stringResult,
          accessibilityHint: string2Result,
          onPress() {
            if (stateFromStores === RelationshipTypes.PENDING_OUTGOING) {
              const obj2 = {
                userDisplayName,
                onConfirm() {
                  closure_1_1({ action: "CANCEL_FRIEND_REQUEST" });
                  trackUserProfileAction(closure_2[18]).cancelFriendRequest(id.id, context);
                },
              };
              const result = UserProfileAlertUtils.confirmCancelFriendRequest(obj2);
            } else {
              trackUserProfileAction({ action: "SEND_FRIEND_REQUEST" });
              const obj4 = { userId: user.id, context };
              RelationshipActionCreatorsDefault.addRelationship(obj4);
            }
          },
          hasCustomProfileTheme,
          isPending: stateFromStores === RelationshipTypes.PENDING_OUTGOING,
        };
        return closure_7(ButtonComponent, obj2);
      }
    }
  }
  return null;
}
const View = fn(17).View;
const RelationshipTypes = fn(1071).RelationshipTypes;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  threeButtonLayout: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 },
  flexGrow: { flex: 1 },
  iconButtonGroup: null,
};
let obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.iconButtonGroup = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileContactButtons.tsx");

export default function UserProfileContactButtons(user) {
  user = user.user;
  ({ disableMessage, navigationReplace: importDefault, disableCalls, hasCustomProfileTheme, style } = user);
  let trackUserProfileAction;
  let onPress;
  function closeUserProfile() {
    require("navigateToLastChannel")();
    require("ActionSheetActionCreators").hideAllActionSheets();
    const obj = require("ActionSheetActionCreators");
    require("ModalActionCreators").popAll();
  }
  closure_4 = async function _handleMessage() {
    trackUserProfileAction({ action: "SEND_MESSAGE" });
    closeUserProfile();
    await tmp3(tmp16[22]).openPrivateChannel({ recipientIds: id.id, navigationReplace });
    if (1 === tmp7) {
      c3 = 0;
      closure_128_0 = tmp16;
      const result = user(tmp16[23]).presentPrivateChannelOpenFailed(closure_128_0);
      c5 = 3;
      user(tmp16[23]);
    } else if (arg0 === 1) {
      c5 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c3 = 0;
    }
    return value;
  };
  trackUserProfileAction = user(trackUserProfileAction[10]).useUserProfileAnalyticsContext().trackUserProfileAction;
  const tmp3 = closure_9();
  let obj = user(trackUserProfileAction[10]);
  items = [onPress];
  const stateFromStores = user(trackUserProfileAction[12]).useStateFromStores(items, () =>
    RelationshipStore.getRelationshipType(user.id),
  );
  const obj2 = user(trackUserProfileAction[12]);
  const gameFriendsForUser = user(trackUserProfileAction[11]).useGameFriendsForUser(user.id);
  const tmp6 = require("usePrivateChannelCall")(user.id, false, () => {
    trackUserProfileAction({ action: "VOICE_CALL" });
    navigateToLastChannelDefault();
    ActionSheetActionCreatorsDefault.hideAllActionSheets();
    ModalActionCreatorsDefault.popAll();
  });
  onPress = tmp6.handlePress;
  ({ text, inCall, accessibilityHint } = tmp6);
  let str = "secondary";
  if (hasCustomProfileTheme) {
    str = "primary";
  }
  colors = require("native").colors;
  const tmp7 = hasCustomProfileTheme ? colors.WHITE : colors.CONTROL_SECONDARY_TEXT_DEFAULT;
  function handleMessage() {
    const self = this;
    const apply = closure_4.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }
  if (stateFromStores !== RelationshipTypes.FRIEND) {
    if (stateFromStores !== RelationshipTypes.BLOCKED) {
      if (stateFromStores !== RelationshipTypes.PENDING_INCOMING) {
        if (0 === gameFriendsForUser.length) {
          const obj4 = { style: null, children: null };
          const items1 = [tmp3.threeButtonLayout, style];
          obj4.style = items1;
          const obj5 = { style: tmp3.flexGrow, children: null };
          const obj6 = { user, location: user.location, hasCustomProfileTheme, ButtonComponent: FlatFriendButton };
          obj5.children = closure_7(FriendRequestButton, obj6);
          const items2 = [closure_7(closure_4, obj5)];
          const obj7 = { style: tmp3.iconButtonGroup, children: null };
          const obj8 = {
            icon: null,
            accessibilityLabel: null,
            accessibilityHint: null,
            variant: null,
            size: "md",
            onPress: null,
            disabled: null,
          };
          const obj9 = { color: tmp7, size: "xs" };
          obj8.icon = closure_7(tmp(tmp2[26]).ChatIcon, obj9);
          const intl7 = tmp(tmp2[16]).intl;
          obj8.accessibilityLabel = intl7.string(tmp(tmp2[16]).t.zROXEV);
          const intl8 = tmp(tmp2[16]).intl;
          const obj10 = { name: require("UserUtils").getName(user) };
          obj8.accessibilityHint = intl8.formatToPlainString(tmp(tmp2[16]).t.zFfSFQ, obj10);
          obj8.variant = str;
          obj8.onPress = handleMessage;
          obj8.disabled = disableMessage;
          const items3 = [closure_7(tmp(tmp2[25]).IconButton, obj8)];
          const obj11 = {
            icon: null,
            accessibilityLabel: null,
            accessibilityHint: null,
            variant: null,
            size: "md",
            onPress: null,
            disabled: null,
          };
          const obj12 = { color: tmp7, size: "xs" };
          obj11.icon = closure_7(tmp(tmp2[27]).PhoneCallIcon, obj12);
          const intl9 = tmp(tmp2[16]).intl;
          obj11.accessibilityLabel = intl9.string(tmp(tmp2[16]).t.JJogjm);
          if (accessibilityHint == null) {
            const intl10 = tmp(tmp2[16]).intl;
            accessibilityHint = intl10.string(tmp(tmp2[16]).t.focH1t);
          }
          obj11.accessibilityHint = accessibilityHint;
          obj11.variant = str;
          if (!inCall) {
            onPress = () => ConfirmStartCall.confirmStartCall(fn);
          }
          obj11.onPress = onPress;
          if (!disableCalls) {
            disableCalls = null == text;
          }
          obj11.disabled = disableCalls;
          items3[1] = closure_7(tmp(tmp2[25]).IconButton, obj11);
          obj7.children = items3;
          items2[1] = closure_8(closure_4, obj7);
          obj4.children = items2;
          let tmp9Result = closure_8(tmp16, obj4, "three-button-group");
          const tmp5Result = require("UserUtils");
        }
        return tmp9Result;
      }
    }
  }
  const obj13 = { style: null, children: null };
  const obj3 = user(trackUserProfileAction[11]);
  const items4 = [{ flexDirection: "row", gap: require("native").space.PX_12 }, style];
  obj13.style = items4;
  const obj15 = { style: { flex: 1 }, children: null };
  const obj16 = {
    text: null,
    icon: null,
    accessibilityLabel: null,
    accessibilityHint: null,
    variant: null,
    size: "md",
    grow: true,
    onPress: null,
    disabled: null,
  };
  const intl = tmp(tmp2[16]).intl;
  obj16.text = intl.string(user(trackUserProfileAction[16]).t.zROXEV);
  obj16.icon = closure_7(user(trackUserProfileAction[26]).ChatIcon, { color: tmp7, size: "xs" });
  const intl2 = tmp(tmp2[16]).intl;
  obj16.accessibilityLabel = intl2.string(user(trackUserProfileAction[16]).t.zROXEV);
  const intl3 = tmp(tmp2[16]).intl;
  const obj17 = { name: null };
  const obj14 = { flexDirection: "row", gap: require("native").space.PX_12 };
  obj17.name = require("UserUtils").getName(user);
  obj16.accessibilityHint = intl3.formatToPlainString(user(trackUserProfileAction[16]).t.zFfSFQ, obj17);
  obj16.variant = str;
  obj16.onPress = handleMessage;
  obj16.disabled = disableMessage;
  obj15.children = closure_7(user(trackUserProfileAction[8]).Button, obj16);
  const items5 = [closure_7(closure_4, obj15)];
  const obj18 = { style: { flex: 1 }, children: null };
  const obj19 = {
    text: null,
    icon: null,
    accessibilityLabel: null,
    accessibilityHint: null,
    variant: null,
    size: "md",
    grow: true,
    onPress: null,
    disabled: null,
  };
  const intl4 = tmp(tmp2[16]).intl;
  obj19.text = intl4.string(user(trackUserProfileAction[16]).t.JJogjm);
  obj19.icon = closure_7(user(trackUserProfileAction[27]).PhoneCallIcon, { color: tmp7, size: "xs" });
  const intl5 = tmp(tmp2[16]).intl;
  obj19.accessibilityLabel = intl5.string(user(trackUserProfileAction[16]).t.JJogjm);
  let stringResult = accessibilityHint;
  if (accessibilityHint == null) {
    const intl6 = tmp(tmp2[16]).intl;
    stringResult = intl6.string(tmp(tmp2[16]).t.focH1t);
  }
  obj19.accessibilityHint = stringResult;
  obj19.variant = str;
  let fn2 = onPress;
  if (!inCall) {
    fn2 = () => ConfirmStartCall.confirmStartCall(fn);
  }
  obj19.onPress = fn2;
  let tmp13 = disableCalls;
  if (!disableCalls) {
    tmp13 = null == text;
  }
  obj19.disabled = tmp13;
  obj18.children = closure_7(user(trackUserProfileAction[8]).Button, obj19);
  items5[1] = closure_7(closure_4, obj18);
  obj13.children = items5;
  tmp9Result = closure_8(tmp10, obj13, "two-button-group");
  const tmp5Result2 = require("UserUtils");
}
