// discord_app/modules/waterwheels/discover/native/DiscoverConnectionCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import AvatarUtils from "../../../../utils/AvatarUtils.tsx";
import _modDef2711 from "../../Waterwheels.messages.js";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import LinearGradientDefault from "../../../../../_runtime/05699_LinearGradient.js";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import LinkIcon from "../../../../design/components/Icon/native/redesign/generated/LinkIcon.tsx";
import PlatformsDefault from "../../../../lib/Platforms.tsx";
import GameControllerIcon from "../../../../design/components/Icon/native/redesign/generated/GameControllerIcon.tsx";
import useGame from "../../../games/hooks/useGame.tsx";
import ExperimentalGameControllerLinkIcon from "../../../../design/components/Icon/native/redesign/generated/ExperimentalGameControllerLinkIcon.tsx";
import WaterwheelsSectionLabelDefault from "../../cards/native/WaterwheelsSectionLabel.tsx";
import _mod18273 from "../../../../../_runtime/metro/18273__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ View: c3, StyleSheet } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5154);
let obj2 = {
  section: { gap: nativeDefault.space.PX_8 },
  card: null,
  art: null,
  gradient: null,
  platforms: null,
  platform: null,
  playstation: null,
  steam: null,
  platformIcon: null,
  activityArt: null,
  activity: null,
  game: null,
  badge: null,
  badgeIcon: null,
  playtime: null,
  friends: null,
  friendImage: null,
  content: null,
  copy: null,
};
let obj3 = { gap: nativeDefault.space.PX_8 };
obj2.card = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  overflow: "hidden",
};
obj2.art = { height: 108, alignItems: "center", justifyContent: "center", overflow: "hidden" };
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj2.gradient = {};
let size = { width: 121, height: nativeDefault.space.PX_80 };
obj2.platforms = size;
const size1 = { position: "absolute", width: 62, height: 62, alignItems: "center", justifyContent: "center" };
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
obj2.platform = size1;
const rect = {
  left: nativeDefault.space.PX_4,
  top: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.md,
  transform: null,
  zIndex: 1,
};
let items = [{ rotate: "-10deg" }];
rect.transform = items;
obj2.playstation = rect;
const rect1 = {
  left: nativeDefault.space.PX_48 + nativeDefault.space.PX_8,
  top: nativeDefault.space.PX_12 + nativeDefault.space.PX_4 / 2,
  borderRadius: nativeDefault.radii.round,
};
obj2.steam = rect1;
obj2.platformIcon = { width: 36, height: 36 };
const size2 = { width: 216, height: 88, transform: null };
let items1 = [{ scale: 0.9 }];
size2.transform = items1;
obj2.activityArt = size2;
const size3 = {
  position: "absolute",
  left: nativeDefault.space.PX_4 / 2,
  top: nativeDefault.space.PX_6,
  width: 162,
  height: nativeDefault.space.PX_64,
  padding: nativeDefault.space.PX_10,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  transform: null,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderWidth: 1,
  borderRadius: nativeDefault.radii.xl - 3,
};
let items2 = [{ rotate: "-4deg" }];
size3.transform = items2;
const merged2 = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
obj2.activity = size3;
const size4 = {
  width: 44,
  height: 44,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.game = size4;
const size5 = {
  position: "absolute",
  right: -2,
  bottom: -2,
  width: nativeDefault.space.PX_16,
  height: nativeDefault.space.PX_16,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
  alignItems: "center",
  justifyContent: "center",
};
obj2.badge = size5;
const size6 = { width: nativeDefault.space.PX_12, height: nativeDefault.space.PX_12 };
obj2.badgeIcon = size6;
let obj4 = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  overflow: "hidden",
};
let obj5 = {};
obj2.playtime = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
const rect2 = {
  position: "absolute",
  left: nativeDefault.space.PX_128 - nativeDefault.space.PX_4 / 2,
  top: nativeDefault.space.PX_40 - nativeDefault.space.PX_4 / 4,
  paddingHorizontal: nativeDefault.space.PX_10,
  paddingVertical: nativeDefault.space.PX_8,
  borderWidth: 1,
  borderRadius: nativeDefault.radii.round,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  transform: null,
};
let items3 = [{ rotate: "4deg" }];
rect2.transform = items3;
const merged3 = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
obj2.friends = rect2;
obj2.friendImage = { width: 67, height: 27 };
let obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.content = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_12 };
let obj7 = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_12 };
obj2.copy = { gap: nativeDefault.space.PX_4 };
let closure_6 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverConnectionCard.tsx");

export default function DiscoverConnectionCard(onPress) {
  ({ post, provider } = onPress);
  const tmp = closure_6();
  const data = useGame.useGame(post.gameId).data;
  value = null;
  if (null != provider) {
    value = PlatformsDefault.get(provider);
  }
  const value3 = PlatformsDefault.get("playstation");
  const value4 = PlatformsDefault.get("steam");
  colors = nativeDefault.colors;
  const token = useToken.useToken(
    tmp9 ? colors.EXPRESSIVE_GRADIENT_PINK_START : colors.EXPRESSIVE_GRADIENT_PURPLE_START,
  );
  const tmp2Result = useToken;
  const token1 = useToken.useToken(nativeDefault.colors.BACKGROUND_BASE_LOW);
  if (data != null) {
    const iconURL = data.getIconURL(128);
  }
  const obj5 = { style: tmp.section, children: null };
  const obj6 = { icon: null, text: null };
  const tmp2Result5 = useToken;
  const tmp6Result = WaterwheelsSectionLabelDefault;
  obj6.icon = React4(LinkIcon.LinkIcon, { size: "sm", color: nativeDefault.colors.ICON_MUTED, accessible: false });
  const intl = util.intl;
  const tmp6Result6 = _modDef2711;
  obj6.text = intl.string(null != post.gameId && null != value ? tmp6Result6["M+GlVV"] : tmp6Result6["0JwYUQ"]);
  items = [React4(tmp6Result, obj6)];
  const obj8 = { style: tmp.card, children: null };
  const obj9 = {
    style: tmp.art,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj10 = { colors: null, style: tmp.gradient };
  const items1 = [token, token1];
  obj10.colors = items1;
  const items2 = [React4(LinearGradientDefault, obj10)];
  const obj11 = { style: null, children: null };
  if (null != post.gameId && null != value) {
    obj11.style = tmp.activityArt;
    const obj12 = { style: tmp.activity, children: null };
    if (null != iconURL) {
      const obj13 = { accessible: false, source: null, style: null };
      const obj14 = { uri: iconURL };
      obj13.source = obj14;
      obj13.style = tmp.game;
      let tmp15Result = React4(FastImageDefault, obj13);
    } else {
      const obj15 = { style: tmp.game };
      tmp15Result = React4(React3, obj15);
    }
    const items3 = [tmp15Result];
    let tmp15Result4 = null;
    if (null != value.icon) {
      const items4 = [tmp.badge];
      let tmp27 = null != value.color;
      if (tmp27) {
        const obj16 = { backgroundColor: value.color };
        tmp27 = obj16;
      }
      const obj17 = { style: null, children: null };
      items4[1] = tmp27;
      obj17.style = items4;
      const obj18 = { accessible: false, source: null, style: null };
      const tmp6Result7 = FastImageDefault;
      obj18.source = AvatarUtils.makeSource(value.icon.whitePNG);
      obj18.style = tmp.badgeIcon;
      obj17.children = React4(tmp6Result7, obj18);
      tmp15Result4 = React4(React3, obj17);
      const tmp2Result6 = AvatarUtils;
    }
    const obj19 = { children: null };
    items3[1] = tmp15Result4;
    obj19.children = items3;
    const items5 = [hasOwnProperty(React3, obj19)];
    const obj20 = { children: null };
    const obj21 = { variant: "body-lg/medium", color: "text-default", children: null };
    const intl2 = util.intl;
    obj21.children = intl2.string(util.t.BMTj28);
    const items6 = [React4(Text_Text.Text, obj21)];
    const obj22 = { style: tmp.playtime, children: null };
    const obj23 = { size: "xs", color: nativeDefault.colors.ICON_STATUS_ONLINE };
    const items7 = [
      React4(GameControllerIcon.GameControllerIcon, obj23),
      React4(Text_Text.Text, { variant: "body-md/medium", color: "text-feedback-positive", children: "16:12" }),
    ];
    obj22.children = items7;
    items6[1] = hasOwnProperty(React3, obj22);
    obj20.children = items6;
    items5[1] = hasOwnProperty(React3, obj20);
    obj12.children = items5;
    const items8 = [hasOwnProperty(React3, obj12)];
    const obj24 = { style: tmp.friends, children: null };
    const obj25 = { accessible: false, source: _mod18273, style: tmp.friendImage, resizeMode: "contain" };
    obj24.children = React4(FastImageDefault, obj25);
    items8[1] = React4(React3, obj24);
    obj11.children = items8;
    let tmp24 = obj11;
    const tmp6Result8 = FastImageDefault;
  } else {
    obj11.style = tmp.platforms;
    let icon;
    if (value3 != null) {
      icon = value3.icon;
    }
    let tmp15Result5 = null;
    if (null != icon) {
      const obj26 = { style: null, children: null };
      const items9 = [, ,];
      ({ platform: arr4[0], playstation: arr4[1] } = tmp);
      const obj27 = { backgroundColor: value3.color };
      items9[2] = obj27;
      obj26.style = items9;
      const obj28 = { accessible: false, source: null, style: null };
      const tmp6Result9 = FastImageDefault;
      obj28.source = AvatarUtils.makeSource(value3.icon.whitePNG);
      obj28.style = tmp.platformIcon;
      obj26.children = React4(tmp6Result9, obj28);
      tmp15Result5 = React4(React3, obj26);
      const tmp2Result7 = AvatarUtils;
    }
    const items10 = [tmp15Result5];
    let icon1;
    if (value4 != null) {
      icon1 = value4.icon;
    }
    let tmp15Result6 = null;
    if (null != icon1) {
      const obj29 = { style: null, children: null };
      const items11 = [, ,];
      ({ platform: arr6[0], steam: arr6[1] } = tmp);
      const obj30 = { backgroundColor: value4.color };
      items11[2] = obj30;
      obj29.style = items11;
      const obj31 = { accessible: false, source: null, style: null };
      const tmp6Result10 = FastImageDefault;
      obj31.source = AvatarUtils.makeSource(value4.icon.whitePNG);
      obj31.style = tmp.platformIcon;
      obj29.children = React4(tmp6Result10, obj31);
      tmp15Result6 = React4(React3, obj29);
      const tmp2Result8 = AvatarUtils;
    }
    items10[1] = tmp15Result6;
    obj11.children = items10;
    tmp24 = obj11;
  }
  items2[1] = hasOwnProperty(React3, tmp24);
  obj9.children = items2;
  const items12 = [hasOwnProperty(React3, obj9)];
  const obj32 = { style: tmp.content, children: null };
  const obj33 = { style: tmp.copy, children: null };
  const obj34 = { variant: "body-md/medium", color: "text-strong", children: null };
  const intl3 = util.intl;
  obj34.children = intl3.string(_modDef2711["8mRFUA"]);
  const items13 = [React4(Text_Text.Text, obj34)];
  const obj35 = { variant: "body-sm/normal", color: "text-subtle", children: null };
  const intl4 = util.intl;
  obj35.children = intl4.string(_modDef2711["Y3JHC/"]);
  items13[1] = React4(Text_Text.Text, obj35);
  obj33.children = items13;
  const items14 = [hasOwnProperty(React3, obj33)];
  const obj36 = { size: "sm", variant: "secondary", grow: true, text: null, icon: null, onPress: null };
  const intl5 = util.intl;
  obj36.text = intl5.string(_modDef2711.sbvN6F);
  const obj7 = { size: "sm", color: nativeDefault.colors.ICON_MUTED, accessible: false };
  obj36.icon = React4(ExperimentalGameControllerLinkIcon.ExperimentalGameControllerLinkIcon, {
    size: "sm",
    color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT,
  });
  obj36.onPress = onPress.onPress;
  items14[1] = React4(components_Button_Button.Button, obj36);
  obj32.children = items14;
  items12[1] = hasOwnProperty(React3, obj32);
  obj8.children = items12;
  items[1] = hasOwnProperty(React3, obj8);
  obj5.children = items;
  return hasOwnProperty(React3, obj5);
}
