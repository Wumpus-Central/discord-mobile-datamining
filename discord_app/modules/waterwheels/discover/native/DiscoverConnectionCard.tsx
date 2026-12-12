// discord_app/modules/waterwheels/discover/native/DiscoverConnectionCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import util from "../../../../intl/index.native.tsx";
import AvatarUtils from "../../../../utils/AvatarUtils.tsx";
import _modDef2689 from "../../Waterwheels.messages.js";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import LinearGradientDefault from "../../../../../_runtime/05789_LinearGradient.js";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import LinkIcon from "../../../../design/components/Icon/native/redesign/generated/LinkIcon.tsx";
import PlatformsDefault from "../../../../lib/Platforms.tsx";
import ExperimentalGameControllerLinkIcon from "../../../../design/components/Icon/native/redesign/generated/ExperimentalGameControllerLinkIcon.tsx";
import WaterwheelsSectionLabelDefault from "../../cards/native/WaterwheelsSectionLabel.tsx";
import _mod18612 from "../../../../../_runtime/metro/18612__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ PixelRatio, Platform, StyleSheet, View: c3 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  shadow: null,
  section: null,
  card: null,
  art: null,
  gradient: null,
  gradientBackground: null,
  platforms: null,
  platform: null,
  playstation: null,
  steam: null,
  platformIcon: null,
  steamIcon: null,
  content: null,
  copy: null,
};
const merged = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
obj2.shadow = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let obj3 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj2.section = { gap: nativeDefault.space.PX_8 };
let obj4 = { gap: nativeDefault.space.PX_8 };
obj2.card = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  overflow: "hidden",
};
const PlatformUtils = fn(1381);
let num = 108;
if (PlatformUtils.isAndroid()) {
  num = PixelRatio.roundToNearestPixel(108);
}
let obj5 = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  overflow: "hidden",
};
obj2.art = {
  height: num,
  alignItems: "center",
  justifyContent: "center",
  paddingTop: nativeDefault.space.PX_24,
  paddingBottom: nativeDefault.space.PX_4,
};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj2.gradient = {};
let obj9 = {};
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj9.bottom = 1 / PixelRatio.get();
obj2.gradientBackground = obj9;
let size = { width: 121, height: nativeDefault.space.PX_80 };
obj2.platforms = size;
const size1 = { position: "absolute", width: 62, height: 62, alignItems: "center", justifyContent: "center" };
const merged3 = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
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
  left: nativeDefault.space.PX_48 + nativeDefault.space.PX_6,
  top: nativeDefault.space.PX_12 + nativeDefault.space.PX_4 / 2,
  borderRadius: nativeDefault.radii.round,
  transform: null,
};
let items1 = [{ rotate: "10deg" }];
rect1.transform = items1;
obj2.steam = rect1;
obj2.platformIcon = { width: 36, height: 36 };
obj2.steamIcon = { width: 62, height: 62 };
let obj7 = {
  height: num,
  alignItems: "center",
  justifyContent: "center",
  paddingTop: nativeDefault.space.PX_24,
  paddingBottom: nativeDefault.space.PX_4,
};
let obj8 = {};
obj2.content = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_12 };
let obj10 = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_12 };
obj2.copy = { gap: nativeDefault.space.PX_4 };
let closure_6 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverConnectionCard.tsx");

export default function DiscoverConnectionCard(onPress) {
  const tmp = closure_6();
  value = PlatformsDefault.get("playstation");
  const value2 = PlatformsDefault.get("steam");
  const token = useToken.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_START);
  const token1 = useToken.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_END);
  const token2 = useToken.useToken(nativeDefault.colors.BACKGROUND_SURFACE_HIGH);
  const obj6 = { style: tmp.section, children: null };
  const obj7 = { icon: null, text: null };
  const tmp13 = WaterwheelsSectionLabelDefault;
  obj7.icon = React4(LinkIcon.LinkIcon, { size: "sm", color: nativeDefault.colors.ICON_MUTED, accessible: false });
  const intl = util.intl;
  obj7.text = intl.string(_modDef2689["0JwYUQ"]);
  items = [React4(tmp13, obj7)];
  const obj9 = { style: tmp.shadow, children: null };
  const obj10 = { style: tmp.card, children: null };
  const obj11 = {
    style: tmp.art,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj12 = {
    pointerEvents: "none",
    colors: null,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
    style: tmp.gradientBackground,
  };
  const items1 = [token, token1];
  obj12.colors = items1;
  const items2 = [React4(LinearGradientDefault, obj12), ,];
  const obj13 = { pointerEvents: "none", colors: null, locations: null, style: null };
  const obj8 = { size: "sm", color: nativeDefault.colors.ICON_MUTED, accessible: false };
  const tmp14 = LinearGradientDefault;
  const obj14 = _modDef671(token2);
  const items3 = [_modDef671(token2).alpha(0).hex(), token2];
  obj13.colors = items3;
  obj13.locations = [0, 0.6666666666666666];
  obj13.style = tmp.gradient;
  items2[1] = React4(tmp14, obj13);
  const obj15 = { style: tmp.platforms, children: null };
  let icon;
  if (value != null) {
    icon = value.icon;
  }
  let tmp12Result = null;
  if (null != icon) {
    const obj16 = { style: null, children: null };
    const items4 = [, ,];
    ({ platform: arr5[0], playstation: arr5[1] } = tmp);
    const obj17 = { backgroundColor: value.color };
    items4[2] = obj17;
    obj16.style = items4;
    const obj18 = { accessible: false, source: null, style: null };
    const tmp2Result = FastImageDefault;
    obj18.source = AvatarUtils.makeSource(value.icon.whitePNG);
    obj18.style = tmp.platformIcon;
    obj16.children = React4(tmp2Result, obj18);
    tmp12Result = React4(React3, obj16);
    const tmp6Result = AvatarUtils;
  }
  const items5 = [tmp12Result];
  const items6 = [, ,];
  ({ platform: arr7[0], steam: arr7[1] } = tmp);
  let color;
  if (value2 != null) {
    color = value2.color;
  }
  const obj19 = { style: items6, children: null };
  items6[2] = { backgroundColor: color };
  const obj20 = { accessible: false, source: null, style: null };
  const alphaResult = _modDef671(token2).alpha(0);
  obj20.source = _mod18612;
  obj20.style = tmp.steamIcon;
  obj19.children = React4(FastImageDefault, obj20);
  items5[1] = React4(React3, obj19);
  obj15.children = items5;
  items2[2] = hasOwnProperty(React3, obj15);
  obj11.children = items2;
  const items7 = [hasOwnProperty(React3, obj11)];
  const obj21 = { style: tmp.content, children: null };
  const obj22 = { style: tmp.copy, children: null };
  const obj23 = { variant: "body-md/medium", color: "text-default", children: null };
  const intl2 = util.intl;
  obj23.children = intl2.string(_modDef2689["8mRFUA"]);
  const items8 = [React4(Text_Text.Text, obj23)];
  const obj24 = { variant: "body-sm/normal", color: "text-subtle", children: null };
  const intl3 = util.intl;
  obj24.children = intl3.string(_modDef2689["Y3JHC/"]);
  items8[1] = React4(Text_Text.Text, obj24);
  obj22.children = items8;
  const items9 = [hasOwnProperty(React3, obj22)];
  const obj25 = { size: "sm", variant: "secondary", grow: true, text: null, icon: null, onPress: null };
  const intl4 = util.intl;
  obj25.text = intl4.string(_modDef2689.sbvN6F);
  const tmp2Result2 = FastImageDefault;
  obj25.icon = React4(ExperimentalGameControllerLinkIcon.ExperimentalGameControllerLinkIcon, {
    size: "sm",
    color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT,
  });
  obj25.onPress = onPress.onPress;
  items9[1] = React4(components_Button_Button.Button, obj25);
  obj21.children = items9;
  items7[1] = hasOwnProperty(React3, obj21);
  obj10.children = items7;
  obj9.children = hasOwnProperty(React3, obj10);
  items[1] = React4(React3, obj9);
  obj6.children = items;
  return hasOwnProperty(React3, obj6);
}
