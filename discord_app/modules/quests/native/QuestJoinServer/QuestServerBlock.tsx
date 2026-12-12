// discord_app/modules/quests/native/QuestJoinServer/QuestServerBlock.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AvatarUtilsDefault from "../../../../utils/AvatarUtils.tsx";
import GuildRecordUtils from "../../../../utils/GuildRecordUtils.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import GuildIconDefault from "../../../guild/native/GuildIcon.tsx";
import inlineStyles from "../../../../../_runtime/08108_inlineStyles.js";
import tinycolorDefault from "../../../../../_runtime/08361_tinycolor.js";
import useAvatarColorDefault from "../../../avatar/useAvatarColor.tsx";
import GuildBadgeV2Default from "../../../guild/native/GuildBadgeV2.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function IconGlow(iconUrl) {
  const tmp = closure_11(false);
  const token = useToken.useToken(nativeDefault.colors.CARD_BACKGROUND_DEFAULT);
  const tmp3Result = tinycolorDefault(useAvatarColorDefault(iconUrl.iconUrl, token));
  ({ h, s } = tinycolorDefault(useAvatarColorDefault(iconUrl.iconUrl, token)).toHsl());
  const obj2 = { h, s: null, l: null };
  const toHslResult = tinycolorDefault(useAvatarColorDefault(iconUrl.iconUrl, token)).toHsl();
  obj2.s = Math.min(s, 0.5);
  const tmp5 = tinycolorDefault;
  obj2.l = Math.min(tinycolorDefault(token).toHsl().l, 0.8);
  const obj4 = tinycolorDefault(token);
  const toHexStringResult = tmp5(obj2).toHexString();
  const id = noop.useId();
  const id1 = noop.useId();
  const size = {
    style: tmp.glow,
    width: "100%",
    height: 72,
    accessible: false,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj3 = { children: null };
  const obj5 = { id, cx: "50%", cy: "0%", rx: "45%", ry: "100%", gradientUnits: "objectBoundingBox", children: null };
  items = [
    React6(inlineStyles.Stop, { offset: "0", stopColor: toHexStringResult, stopOpacity: 0.45 }),
    React6(inlineStyles.Stop, { offset: "1", stopColor: toHexStringResult, stopOpacity: 0 }),
  ];
  obj5.children = items;
  const items1 = [refs(inlineStyles.RadialGradient, obj5)];
  const obj6 = {
    id: id1,
    cx: "50%",
    cy: "0%",
    rx: "45%",
    ry: "100%",
    gradientUnits: "objectBoundingBox",
    children: null,
  };
  const items2 = [
    React6(inlineStyles.Stop, { offset: "0", stopColor: "#808080", stopOpacity: 0.06 }),
    React6(inlineStyles.Stop, { offset: "1", stopColor: "#808080", stopOpacity: 0 }),
  ];
  obj6.children = items2;
  items1[1] = refs(inlineStyles.RadialGradient, obj6);
  obj3.children = items1;
  const items3 = [refs(inlineStyles.Defs, obj3), ,];
  const size1 = { width: "100%", height: "100%", fill: "url(#" + id1 + ")" };
  items3[1] = React6(inlineStyles.Rect, size1);
  const size2 = { width: "100%", height: "100%", fill: "url(#" + id + ")" };
  items3[2] = React6(inlineStyles.Rect, size2);
  size.children = items3;
  return refs(inlineStyles.Svg, size);
}
function renderCount(children) {
  return React6(Text_Text.Text, { variant: "body-xs/semibold", color: "text-default", children });
}
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const GuildFeatures = fn(1071).GuildFeatures;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5244);
let closure_11 = createStyles.createStyles((arg0) => {
  const obj = {
    tile: {
      borderRadius: nativeDefault.space.PX_20,
      backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT,
      overflow: "hidden",
    },
    banner: { position: "absolute", top: 0, left: 0, right: 0, height: 100, resizeMode: "cover" },
    body: null,
    name: null,
    nameRow: null,
    badge: null,
    footer: null,
    counts: null,
    count: null,
    dot: null,
    onlineDot: null,
    member: null,
    avatars: null,
    smallIcon: null,
    avatar: null,
    glow: null,
    edge: null,
  };
  const space = nativeDefault.space;
  if (arg0) {
    let PX_24 = space.PX_80 - nativeDefault.space.PX_6;
  } else {
    PX_24 = space.PX_24;
  }
  const obj2 = {
    borderRadius: nativeDefault.space.PX_20,
    backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT,
    overflow: "hidden",
  };
  obj.body = {
    paddingTop: PX_24,
    paddingHorizontal: nativeDefault.space.PX_20,
    gap: nativeDefault.space.PX_10 + nativeDefault.space.PX_4,
  };
  obj.name = { flexShrink: 1 };
  const obj3 = {
    paddingTop: PX_24,
    paddingHorizontal: nativeDefault.space.PX_20,
    gap: nativeDefault.space.PX_10 + nativeDefault.space.PX_4,
  };
  obj.nameRow = { flexDirection: "row", gap: nativeDefault.space.PX_6, alignItems: "center" };
  const size = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16 };
  obj.badge = size;
  const obj4 = { flexDirection: "row", gap: nativeDefault.space.PX_6, alignItems: "center" };
  obj.footer = {
    marginTop: nativeDefault.space.PX_20,
    paddingHorizontal: nativeDefault.space.PX_20,
    paddingVertical: nativeDefault.space.PX_10 + nativeDefault.space.PX_4,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    justifyContent: "center",
  };
  const obj5 = {
    marginTop: nativeDefault.space.PX_20,
    paddingHorizontal: nativeDefault.space.PX_20,
    paddingVertical: nativeDefault.space.PX_10 + nativeDefault.space.PX_4,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    justifyContent: "center",
  };
  obj.counts = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_16 };
  const obj6 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_16 };
  obj.count = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
  const size1 = {
    width: nativeDefault.space.PX_8,
    height: nativeDefault.space.PX_8,
    borderRadius: nativeDefault.radii.round,
    backgroundColor: nativeDefault.colors.TEXT_MUTED,
  };
  obj.dot = size1;
  const obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
  obj.onlineDot = { backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE };
  const obj8 = { backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE };
  obj.member = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.avatars = { flexDirection: "row", alignItems: "center" };
  const obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.smallIcon = {
    borderRadius: nativeDefault.space.PX_10,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
  };
  const size2 = {
    width: nativeDefault.space.PX_32,
    height: nativeDefault.space.PX_32,
    marginLeft: -nativeDefault.space.PX_12,
    borderRadius: nativeDefault.radii.round,
    borderWidth: 3,
    borderColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT,
  };
  obj.avatar = size2;
  const rect = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: nativeDefault.space.PX_64 + nativeDefault.space.PX_8,
  };
  obj.glow = rect;
  obj.edge = absoluteFillObject.absoluteFillObject;
  return obj;
});
let size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestServerBlock.tsx");

export default function QuestServerBlock(profile) {
  profile = profile.profile;
  importDefault = undefined;
  dependencyMap = undefined;
  items = [profile];
  ({ joined, showBanner } = profile);
  const memo = noop.useMemo(() => GuildRecordUtils.fromGuildProfile(profile), items);
  let guildDiscoverySplashURL = null;
  if (showBanner) {
    const features = memo.features;
    guildDiscoverySplashURL = null;
    if (features.has(GuildFeatures.DISCOVERABLE)) {
      guildDiscoverySplashURL = null;
      if (null != profile.customBanner) {
        ({ id: obj3.id, customBanner: obj3.splash } = profile);
        guildDiscoverySplashURL = AvatarUtilsDefault.getGuildDiscoverySplashURL({ id: null, splash: null, size: 1024 });
        const obj5 = { id: null, splash: null, size: 1024 };
      }
    }
  }
  const tmp6 = closure_11(null != guildDiscoverySplashURL);
  const guildIconURL = AvatarUtilsDefault.getGuildIconURL({ id: profile.id, icon: profile.icon, size: 64 });
  const obj8 = { id: profile.id, icon: profile.icon, size: 64 };
  const items1 = [UserStore];
  const stateFromStores = profile(504).useStateFromStores(items1, () => currentUser.getCurrentUser());
  const obj6 = profile(504);
  const token = profile(5753).useToken(nativeDefault.colors.BORDER_STRONG);
  const id = noop.useId();
  const obj7 = profile(5753);
  [size, c1] = noop.useState({ width: 0, height: 0 });
  const tmp15 = _slicedToArray(noop.useState(nativeDefault.space.PX_32), 2);
  dependencyMap = tmp15[1];
  const obj9 = {
    style: tmp6.tile,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout);
    },
    children: null,
  };
  if (null != guildDiscoverySplashURL) {
    const obj10 = { source: null, style: null, accessible: false, importantForAccessibility: "no-hide-descendants" };
    const obj11 = { uri: guildDiscoverySplashURL };
    obj10.source = obj11;
    obj10.style = tmp6.banner;
    let tmp18 = closure_9(tmp7(5958), obj10);
  } else {
    tmp18 = null != profile.icon && null != guildIconURL;
    if (tmp18) {
      const obj13 = { iconUrl: guildIconURL };
      tmp18 = closure_9(IconGlow, obj13);
    }
  }
  const items2 = [tmp18, , ,];
  let tmp16Result = size.width > 0 && size.height > 0;
  if (tmp16Result) {
    const size1 = {
      style: tmp6.edge,
      width: null,
      height: null,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    ({ width: obj12.width, height: obj12.height } = size);
    const obj14 = { children: null };
    const obj15 = { id, x1: "0", y1: "0", x2: "0", y2: "1", children: null };
    const obj16 = { offset: "0", stopColor: token };
    const items3 = [closure_9(tmp10(8108).Stop, obj16)];
    const obj17 = { offset: "1", stopColor: token, stopOpacity: 0 };
    items3[1] = closure_9(tmp10(8108).Stop, obj17);
    obj15.children = items3;
    obj14.children = closure_10(tmp10(8108).LinearGradient, obj15);
    const items4 = [closure_9(tmp10(8108).Defs, obj14)];
    const size2 = { x: 0.5, y: 0.5, width: null, height: null, rx: null, stroke: null, strokeWidth: 1, fill: "none" };
    const _Math = Math;
    size2.width = Math.max(0, size.width - 1);
    const _Math2 = Math;
    size2.height = Math.max(0, size.height - 1);
    size2.rx = tmp7(575).space.PX_20 - 0.5;
    const _HermesInternal = HermesInternal;
    size2.stroke = "url(#" + id + ")";
    items4[1] = closure_9(tmp10(8108).Rect, size2);
    size1.children = items4;
    tmp16Result = closure_10(tmp10(8108).Svg, size1);
  }
  items2[1] = tmp16Result;
  const obj18 = { style: tmp6.body, children: null };
  const obj19 = {
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj20 = { icon: guildIconURL, size: null, value: null, selected: false };
  const tmp14 = _slicedToArray(noop.useState({ width: 0, height: 0 }), 2);
  obj20.size = profile(6708).GuildIconSizes.LARGE;
  obj20.value = profile.name;
  obj19.children = closure_9(GuildIconDefault, obj20);
  const items5 = [closure_9(closure_6, obj19), ,];
  const obj21 = { style: tmp6.nameRow, children: null };
  const items6 = [
    closure_9(profile(5762).Text, {
      variant: "heading-lg/semibold",
      color: "text-strong",
      lineClamp: 2,
      style: tmp6.name,
      children: profile.name,
    }),
    closure_9(GuildBadgeV2Default, { guild: memo, style: tmp6.badge }),
  ];
  obj21.children = items6;
  items5[1] = closure_10(closure_6, obj21);
  let tmp25Result = "" !== profile.description;
  if (tmp25Result) {
    const obj24 = { variant: "body-md/normal", color: "text-muted", lineClamp: 3, children: profile.description };
    tmp25Result = closure_9(tmp10(5762).Text, obj24);
  }
  items5[2] = tmp25Result;
  obj18.children = items5;
  items2[2] = closure_10(closure_6, obj18);
  const obj25 = { style: null, children: null };
  const items7 = [tmp6.footer];
  const obj22 = {
    variant: "heading-lg/semibold",
    color: "text-strong",
    lineClamp: 2,
    style: tmp6.name,
    children: profile.name,
  };
  const obj23 = { guild: memo, style: tmp6.badge };
  const tmp7Result = GuildIconDefault;
  items7[1] = { minHeight: tmp15[0] + 2 * (nativeDefault.space.PX_10 + nativeDefault.space.PX_4) };
  obj25.style = items7;
  if (joined) {
    const obj27 = { style: tmp6.member, children: null };
    const obj28 = {
      style: tmp6.avatars,
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const obj29 = {
      icon: guildIconURL,
      size: tmp10(6708).GuildIconSizes.SMALL_32,
      value: profile.name,
      selected: false,
      style: tmp6.smallIcon,
    };
    const items8 = [closure_9(tmp7(6708), obj29)];
    let tmp25Result2 = null != stateFromStores;
    if (tmp25Result2) {
      const obj30 = { source: null, style: null };
      const tmp7Result5 = tmp7(5958);
      obj30.source = tmp7(1416).getUserAvatarSource(stateFromStores, false, 32);
      obj30.style = tmp6.avatar;
      tmp25Result2 = closure_9(tmp7Result5, obj30);
      const tmp7Result6 = tmp7(1416);
    }
    items8[1] = tmp25Result2;
    obj28.children = items8;
    const items9 = [closure_10(closure_6, obj28)];
    const obj31 = { variant: "body-sm/semibold", color: "text-feedback-positive", lineClamp: 1, children: null };
    const intl5 = tmp10(1113).intl;
    obj31.children = intl5.string(tmp10(1113).t.IlqtL9);
    items9[1] = closure_9(tmp10(5762).Text, obj31);
    obj27.children = items9;
    let obj32 = obj27;
    const tmp7Result4 = tmp7(6708);
  } else {
    obj32 = {
      style: tmp6.counts,
      onLayout(nativeEvent) {
        return closure_2(Math.max(nativeDefault.space.PX_32, nativeEvent.nativeEvent.layout.height));
      },
      children: null,
    };
    const obj33 = { style: tmp6.count, accessible: true, accessibilityLabel: null, children: null };
    const intl = tmp10(1113).intl;
    const obj34 = { membersOnline: profile.onlineCount };
    obj33.accessibilityLabel = intl.formatToPlainString(tmp10(1113).t["LC+S+m"], obj34);
    const obj35 = { style: null };
    const items10 = [,];
    ({ dot: arr9[0], onlineDot: arr9[1] } = tmp6);
    obj35.style = items10;
    const items11 = [closure_9(closure_6, obj35)];
    const obj36 = { variant: "body-xs/medium", color: "text-muted", children: null };
    const intl2 = tmp10(1113).intl;
    const obj37 = { count: profile.onlineCount, countHook: renderCount };
    obj36.children = intl2.format(tmp10(1113).t["4q108g"], obj37);
    items11[1] = closure_9(tmp10(5762).Text, obj36);
    obj33.children = items11;
    const items12 = [closure_10(closure_6, obj33)];
    const obj38 = { style: tmp6.count, accessible: true, accessibilityLabel: null, children: null };
    const intl3 = tmp10(1113).intl;
    const obj39 = { count: profile.memberCount };
    obj38.accessibilityLabel = intl3.formatToPlainString(tmp10(1113).t.zRl6XR, obj39);
    const obj40 = { style: tmp6.dot };
    const items13 = [closure_9(closure_6, obj40)];
    const obj41 = { variant: "body-xs/medium", color: "text-muted", children: null };
    const intl4 = tmp10(1113).intl;
    const obj42 = { count: profile.memberCount, countHook: renderCount };
    obj41.children = intl4.format(tmp10(1113).t["1DuiGd"], obj42);
    items13[1] = closure_9(tmp10(5762).Text, obj41);
    obj38.children = items13;
    items12[1] = closure_10(closure_6, obj38);
    obj32.children = items12;
  }
  obj25.children = closure_10(closure_6, obj32);
  items2[3] = closure_9(closure_6, obj25);
  obj9.children = items2;
  return closure_10(closure_6, obj9);
}
