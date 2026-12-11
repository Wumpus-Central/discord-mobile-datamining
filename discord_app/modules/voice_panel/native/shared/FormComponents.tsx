// discord_app/modules/voice_panel/native/shared/FormComponents.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import NativeViewDefault from "../../../core/native/NativeView.tsx";
import TableRowGroup from "../../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import CallActionCreatorsDefault from "../../../../actions/CallActionCreators.tsx";
import VoiceStateIconUtils from "../utils/VoiceStateIconUtils.tsx";
import VoiceStateIcons from "VoiceStateIcons.tsx";
import StreamerApplicationSelectors from "../../../go_live/utils/StreamerApplicationSelectors.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import PresenceStore from "../../../../stores/PresenceStore.tsx";

require = fn;
function VoiceBadges(arg0) {
  ({ muteDeafenIconState, videoIconState } = arg0);
  const tmp = closure_7();
  const obj = { style: tmp.voiceBadgesContainer, children: null };
  let tmp6 = null;
  if (null != muteDeafenIconState) {
    const obj2 = { style: tmp.iconWrapper, accessibilityLabel: null, children: null };
    const tmp3Result = NativeViewDefault;
    obj2.accessibilityLabel = VoiceStateIconUtils.getMuteDeafenIconAccessibilityLabel(muteDeafenIconState);
    const obj4 = { state: muteDeafenIconState, size: native.IconSizes.SMALL, style: tmp.icon };
    obj2.children = hasOwnProperty(VoiceStateIcons.MuteDeafenIcon, obj4);
    tmp6 = hasOwnProperty(tmp3Result, obj2);
  }
  items = [tmp6];
  let tmp10 = null;
  if (null != videoIconState) {
    const obj5 = { style: tmp.iconWrapper, accessibilityLabel: null, children: null };
    const tmp3Result2 = NativeViewDefault;
    obj5.accessibilityLabel = VoiceStateIconUtils.getVideoIconAccessibilityLabel(videoIconState);
    const obj7 = { state: videoIconState, size: native.IconSizes.SMALL, style: tmp.icon };
    obj5.children = hasOwnProperty(VoiceStateIcons.VideoIcon, obj7);
    tmp10 = hasOwnProperty(tmp3Result2, obj5);
  }
  items[1] = tmp10;
  obj.children = items;
  return timestampProducer(NativeViewDefault, obj);
}
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5238);
let obj2 = {
  container: { marginHorizontal: 16 },
  voiceBadgesContainer: { flexDirection: "row" },
  iconWrapper: {
    marginLeft: 8,
    padding: 6,
    backgroundColor: nativeDefault.colors.MOBILE_VOICE_PANEL_BADGE_BACKGROUND,
    borderRadius: nativeDefault.radii.round,
  },
  icon: null,
  notConnectedAvatar: null,
  memberRow: null,
  trailingContainer: null,
};
let size = { width: 16, height: 16, tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT };
obj2.icon = size;
obj2.notConnectedAvatar = { opacity: 0.5 };
obj2.memberRow = { flexDirection: "row", alignItems: "center", gap: 4 };
obj2.trailingContainer = { flexDirection: "row", alignItems: "center", gap: 8 };
let closure_7 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/shared/FormComponents.tsx");

export function VoicePanelFormSection(style) {
  const merged = Object.assign(style, Object.assign({ style: 0 }));
  const obj = { style: null, children: null };
  items = [closure_7().container, style.style];
  obj.style = items;
  const tmp2 = closure_7();
  const merged1 = Object.assign(merged);
  obj.children = hasOwnProperty(TableRowGroup.TableRowGroup, {});
  return hasOwnProperty(NativeViewDefault, obj);
}
export function MemberRowItem(user) {
  user = user.user;
  const channelId = user.channelId;
  let flag = user.selfStream;
  if (flag === undefined) {
    flag = false;
  }
  ({ nick, guildId, notConnected } = user);
  if (notConnected === undefined) {
    notConnected = false;
  }
  ({ showSecureFramesUI, showRing } = user);
  if (showSecureFramesUI === undefined) {
    showSecureFramesUI = false;
  }
  let flag2 = user.showGameActivity;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const tmp = closure_7();
  const analyticsLocations = channelId(flag[10])().analyticsLocations;
  const muteDeafenIconState = user(flag[7]).useMuteDeafenIconState(user.id, guildId);
  let obj = user(flag[7]);
  const videoIconState = user(flag[7]).useVideoIconState(user.id, guildId);
  const id = user.id;
  let obj2 = user(flag[7]);
  const isUserSecureFramesVerified = user(flag[11]).useIsUserSecureFramesVerified({ userId: id, channelId });
  const obj3 = user(flag[11]);
  const canRing = user(flag[12]).useCanRing(user);
  const obj4 = user(flag[12]);
  const obj5 = { userId: user.id, guildId };
  const tmp9 = channelId(flag[13])({ userId: user.id, guildId });
  const displayNameStylesFont = user(flag[14]).useDisplayNameStylesFont({ displayNameStyles: tmp9 });
  items = [id, channelId, analyticsLocations];
  const callback = analyticsLocations.useCallback(() => {
    showUserProfileActionSheetDefault({
      userId: id,
      channelId,
      isVoiceContext: true,
      sourceAnalyticsLocations: analyticsLocations,
    });
  }, items);
  const obj6 = user(flag[14]);
  const obj7 = analyticsLocations;
  const items1 = [id];
  const stateFromStores = user(flag[16]).useStateFromStores(items1, () =>
    StreamerApplicationSelectors.getStreamerActivityByUserId(id, PresenceStore),
  );
  const first = channelId(flag[18])(id, guildId, flag2)[0];
  application_id = undefined;
  if (first != null) {
    application_id = first.application_id;
  }
  const gameRecord = tmp2(tmp3[19])(application_id).gameRecord;
  const items2 = [stateFromStores, flag];
  let tmp16 = true === showRing;
  const memo = obj7.useMemo(() => {
    if (!flag) {
      return null;
    } else {
      let obj = stateFromStores;
      if (null == stateFromStores) {
        const intl = util.intl;
        intl.string(util.t.eXan7B);
      }
      const intl2 = util.intl;
      if (null == obj.details) {
        obj = { variant: "body-xs/medium", color: "text-muted", lineClamp: 1, children: null };
        const obj2 = { name: obj.name };
        obj.children = intl2.format(tmp12, obj2);
        hasOwnProperty(Text_Text.Text, obj);
      }
      const details = obj.details;
    }
  }, items2);
  if (tmp16) {
    tmp16 = canRing;
  }
  const obj9 = { onPress: callback, icon: null, subLabel: null, trailing: null, label: null };
  const obj10 = { user, guildId, size: user(flag[9]).AvatarSizes.REFRESH_MEDIUM_32, style: null };
  let notConnectedAvatar;
  if (notConnected) {
    notConnectedAvatar = tmp.notConnectedAvatar;
  }
  obj10.style = notConnectedAvatar;
  obj9.icon = stateFromStores(user(flag[9]).Avatar, obj10);
  obj9.subLabel = memo;
  if (!tmp16) {
    obj9.trailing = tmp21Result;
    if (nick == null) {
      nick = tmp4(tmp3[26]).getName(user);
      const tmp4Result = tmp4(tmp3[26]);
    }
    const obj11 = { style: tmp.memberRow, children: null };
    let str = "text-default";
    if (notConnected) {
      str = "text-muted";
    }
    const obj12 = { variant: "body-md/semibold", color: str, style: null, children: null };
    let tmp28 = null != displayNameStylesFont;
    if (tmp28) {
      const obj13 = { fontFamily: displayNameStylesFont };
      tmp28 = obj13;
    }
    obj12.style = tmp28;
    obj12.children = nick;
    const items3 = [tmp18(tmp4(tmp3[20]).Text, obj12), ,];
    const obj14 = { userId: user.id };
    items3[1] = tmp18(tmp2(tmp3[27]), obj14);
    let tmp18Result = null;
    if (showSecureFramesUI) {
      tmp18Result = null;
      if (isUserSecureFramesVerified) {
        const obj15 = { size: "xs", style: tmp.icon };
        tmp18Result = tmp18(tmp4(tmp3[28]).ShieldLockIcon, obj15);
      }
    }
    items3[2] = tmp18Result;
    obj11.children = items3;
    obj9.label = closure_6(tmp2(tmp3[5]), obj11);
    return tmp18(tmp4(tmp3[22]).TableRow, obj9);
  }
  const obj16 = { style: tmp.trailingContainer, children: null };
  const obj8 = user(flag[16]);
  const tmp17 = null != muteDeafenIconState || null != videoIconState;
  if (tmp16) {
    const obj17 = {
      size: "sm",
      variant: "secondary",
      onPress() {
        items = [user.id];
        return CallActionCreatorsDefault.ring(channelId, items, "voice_panel_floating_cta");
      },
      text: null,
    };
    let intl = tmp4(tmp3[21]).intl;
    obj17.text = intl.string(tmp4(tmp3[21]).t.bHa9kN);
    let tmp18Result3 = tmp18(tmp4(tmp3[23]).Button, obj17);
  } else {
    tmp18Result3 = null;
    if (tmp17) {
      const obj18 = { muteDeafenIconState, videoIconState };
      tmp18Result3 = tmp18(VoiceBadges, obj18);
    }
  }
  const items4 = [tmp18Result3];
  let tmp18Result4 = null;
  if (null != gameRecord) {
    const obj19 = { game: gameRecord, size: 24, fallback: "placeholder" };
    tmp18Result4 = tmp18(tmp2(tmp3[25]), obj19);
  }
  items4[1] = tmp18Result4;
  obj16.children = items4;
  const tmp2Result2 = channelId(flag[5]);
  tmp21Result = closure_6(channelId(flag[5]), obj16);
}
