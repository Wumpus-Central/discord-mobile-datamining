// discord_app/modules/quests/native/QuestJoinServer/QuestServerBlock.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AvatarUtilsDefault from "../../../../utils/AvatarUtils.tsx";
import GuildRecordUtils from "../../../../utils/GuildRecordUtils.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import GuildIconDefault from "../../../guild/native/GuildIcon.tsx";
import inlineStyles from "../../../../../_runtime/08175_inlineStyles.js";
import tinycolorDefault from "../../../../../_runtime/08429_tinycolor.js";
import useAvatarColorDefault from "../../../avatar/useAvatarColor.tsx";
import GuildBadgeV2Default from "../../../guild/native/GuildBadgeV2.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function IconGlow(iconUrl) {
  const tmp = closure_12(false);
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
    refs(inlineStyles.Stop, { offset: "0", stopColor: toHexStringResult, stopOpacity: 0.45 }),
    refs(inlineStyles.Stop, { offset: "1", stopColor: toHexStringResult, stopOpacity: 0 }),
  ];
  obj5.children = items;
  const items1 = [closure_1_11(inlineStyles.RadialGradient, obj5)];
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
    refs(inlineStyles.Stop, { offset: "0", stopColor: "#808080", stopOpacity: 0.06 }),
    refs(inlineStyles.Stop, { offset: "1", stopColor: "#808080", stopOpacity: 0 }),
  ];
  obj6.children = items2;
  items1[1] = closure_1_11(inlineStyles.RadialGradient, obj6);
  obj3.children = items1;
  const items3 = [closure_1_11(inlineStyles.Defs, obj3), ,];
  const size1 = { width: "100%", height: "100%", fill: "url(#" + id1 + ")" };
  items3[1] = refs(inlineStyles.Rect, size1);
  const size2 = { width: "100%", height: "100%", fill: "url(#" + id + ")" };
  items3[2] = refs(inlineStyles.Rect, size2);
  size.children = items3;
  return closure_1_11(inlineStyles.Svg, size);
}
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const Constants = fn(1071);
({ Fonts: closure_8, GuildFeatures: closure_9 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5307);
let closure_12 = createStyles.createStyles((arg0) => {
  const obj = {
    tile: {
      borderRadius: nativeDefault.space.PX_20,
      backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT,
      overflow: "hidden",
    },
    banner: { position: "absolute", top: 0, left: 0, right: 0, height: 100, resizeMode: "cover" },
    body: null,
    icon: null,
    name: null,
    description: null,
    countText: null,
    nameRow: null,
    badge: null,
    footer: null,
    footerLine: null,
    counts: null,
    count: null,
    dot: null,
    onlineDot: null,
    member: null,
    avatars: null,
    smallIcon: null,
    avatar: null,
    avatarImage: null,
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
  const obj3 = {
    paddingTop: PX_24,
    paddingHorizontal: nativeDefault.space.PX_20,
    gap: nativeDefault.space.PX_10 + nativeDefault.space.PX_4,
  };
  obj.icon = { borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
  obj.name = { flexShrink: 1, fontSize: 18, fontFamily: constants.PRIMARY_BOLD };
  obj.description = { fontSize: 15 };
  obj.countText = { fontSize: 13 };
  const obj4 = {
    borderRadius: nativeDefault.radii.lg,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
  };
  const obj5 = { flexShrink: 1, fontSize: 18, fontFamily: constants.PRIMARY_BOLD };
  obj.nameRow = { flexDirection: "row", gap: nativeDefault.space.PX_6, alignItems: "center" };
  const size = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16 };
  obj.badge = size;
  const obj6 = { flexDirection: "row", gap: nativeDefault.space.PX_6, alignItems: "center" };
  obj.footer = {
    marginTop: nativeDefault.space.PX_20,
    paddingHorizontal: nativeDefault.space.PX_20,
    paddingVertical: nativeDefault.space.PX_10 + nativeDefault.space.PX_4,
    justifyContent: "center",
  };
  obj.footerLine = { position: "absolute", top: 0, left: 0 };
  const obj7 = {
    marginTop: nativeDefault.space.PX_20,
    paddingHorizontal: nativeDefault.space.PX_20,
    paddingVertical: nativeDefault.space.PX_10 + nativeDefault.space.PX_4,
    justifyContent: "center",
  };
  obj.counts = {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: nativeDefault.space.PX_4,
    columnGap: nativeDefault.space.PX_16,
  };
  const obj8 = {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: nativeDefault.space.PX_4,
    columnGap: nativeDefault.space.PX_16,
  };
  obj.count = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
  const size1 = {
    width: nativeDefault.space.PX_8,
    height: nativeDefault.space.PX_8,
    borderRadius: nativeDefault.radii.round,
    backgroundColor: nativeDefault.colors.TEXT_MUTED,
  };
  obj.dot = size1;
  const obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
  obj.onlineDot = { backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE };
  const obj10 = { backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE };
  obj.member = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.avatars = { flexDirection: "row", alignItems: "center" };
  const obj11 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.smallIcon = {
    borderRadius: nativeDefault.space.PX_10,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
  };
  const size2 = {
    width: nativeDefault.space.PX_32,
    height: nativeDefault.space.PX_32,
    marginLeft: -nativeDefault.space.PX_12,
  };
  obj.avatar = size2;
  const size3 = {
    position: "absolute",
    top: -3,
    left: -3,
    width: nativeDefault.space.PX_32 + 6,
    height: nativeDefault.space.PX_32 + 6,
    borderRadius: nativeDefault.radii.round,
    borderWidth: 3,
    borderColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT,
  };
  obj.avatarImage = size3;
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
    if (features.has(constants2.DISCOVERABLE)) {
      guildDiscoverySplashURL = null;
      if (null != profile.customBanner) {
        ({ id: obj3.id, customBanner: obj3.splash } = profile);
        guildDiscoverySplashURL = AvatarUtilsDefault.getGuildDiscoverySplashURL({ id: null, splash: null, size: 1024 });
        const obj5 = { id: null, splash: null, size: 1024 };
      }
    }
  }
  const tmp6 = closure_12(null != guildDiscoverySplashURL);
  importDefault = tmp6;
  const guildIconURL = AvatarUtilsDefault.getGuildIconURL({ id: profile.id, icon: profile.icon, size: 64 });
  const obj9 = { id: profile.id, icon: profile.icon, size: 64 };
  const items1 = [UserStore];
  const stateFromStores = profile(504).useStateFromStores(items1, () => currentUser.getCurrentUser());
  const obj6 = profile(504);
  const token = profile(5817).useToken(nativeDefault.colors.BORDER_STRONG);
  const obj7 = profile(5817);
  const token1 = profile(5817).useToken(nativeDefault.colors.BORDER_SUBTLE);
  const id = noop.useId();
  const id1 = noop.useId();
  const obj8 = profile(5817);
  [size, c2] = noop.useState({ width: 0, height: 0 });
  const obj10 = {
    style: tmp6.tile,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout);
    },
    children: null,
  };
  if (null != guildDiscoverySplashURL) {
    const obj11 = { source: null, style: null, accessible: false, importantForAccessibility: "no-hide-descendants" };
    const obj12 = { uri: guildDiscoverySplashURL };
    obj11.source = obj12;
    obj11.style = tmp6.banner;
    let tmp19 = closure_10(tmp7(6022), obj11);
  } else {
    tmp19 = null != profile.icon && null != guildIconURL;
    if (tmp19) {
      const obj14 = { iconUrl: guildIconURL };
      tmp19 = closure_10(IconGlow, obj14);
    }
  }
  const items2 = [tmp19, , ,];
  let tmp17Result = size.width > 0 && size.height > 0;
  if (tmp17Result) {
    const size1 = {
      style: tmp6.edge,
      width: null,
      height: null,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    ({ width: obj13.width, height: obj13.height } = size);
    const obj15 = { children: null };
    const obj16 = { id, cx: "50%", cy: "0%", rx: "75%", ry: "55%", children: null };
    const obj17 = { offset: "0", stopColor: token, stopOpacity: 0.5 };
    const items3 = [closure_10(tmp10(8175).Stop, obj17), ,];
    const obj18 = { offset: "0.6", stopColor: token, stopOpacity: 0.2 };
    items3[1] = closure_10(tmp10(8175).Stop, obj18);
    const obj19 = { offset: "1", stopColor: token, stopOpacity: 0 };
    items3[2] = closure_10(tmp10(8175).Stop, obj19);
    obj16.children = items3;
    obj15.children = closure_11(tmp10(8175).RadialGradient, obj16);
    const items4 = [closure_10(tmp10(8175).Defs, obj15), ,];
    const size2 = { x: 0.5, y: 0.5, width: null, height: null, rx: null, stroke: null, strokeWidth: 1, fill: "none" };
    const _Math = Math;
    size2.width = Math.max(0, size.width - 1);
    const _Math2 = Math;
    size2.height = Math.max(0, size.height - 1);
    size2.rx = tmp7(575).space.PX_20 - 0.5;
    size2.stroke = token1;
    items4[1] = closure_10(tmp10(8175).Rect, size2);
    const size3 = { x: 0.5, y: 0.5, width: null, height: null, rx: null, stroke: null, strokeWidth: 1, fill: "none" };
    const _Math3 = Math;
    size3.width = Math.max(0, size.width - 1);
    const _Math4 = Math;
    size3.height = Math.max(0, size.height - 1);
    size3.rx = tmp7(575).space.PX_20 - 0.5;
    const _HermesInternal = HermesInternal;
    size3.stroke = "url(#" + id + ")";
    items4[2] = closure_10(tmp10(8175).Rect, size3);
    size1.children = items4;
    tmp17Result = closure_11(tmp10(8175).Svg, size1);
  }
  items2[1] = tmp17Result;
  const obj20 = { style: tmp6.body, children: null };
  const obj21 = {
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj22 = { icon: guildIconURL, size: null, value: null, selected: false, style: null };
  const tmp16 = _slicedToArray(noop.useState({ width: 0, height: 0 }), 2);
  obj22.size = profile(6772).GuildIconSizes.LARGE;
  obj22.value = profile.name;
  obj22.style = tmp6.icon;
  obj21.children = closure_10(GuildIconDefault, obj22);
  const items5 = [closure_10(closure_6, obj21), ,];
  const obj23 = { style: tmp6.nameRow, children: null };
  const items6 = [
    closure_10(profile(5826).Text, {
      variant: "heading-lg/semibold",
      color: "text-strong",
      lineClamp: 2,
      style: tmp6.name,
      children: profile.name,
    }),
    closure_10(GuildBadgeV2Default, { guild: memo, style: tmp6.badge }),
  ];
  obj23.children = items6;
  items5[1] = closure_11(closure_6, obj23);
  let tmp26Result = "" !== profile.description;
  if (tmp26Result) {
    const obj26 = {
      variant: "body-md/normal",
      color: "text-subtle",
      lineClamp: 3,
      style: tmp6.description,
      children: profile.description,
    };
    tmp26Result = closure_10(tmp10(5826).Text, obj26);
  }
  items5[2] = tmp26Result;
  obj20.children = items5;
  items2[2] = closure_11(closure_6, obj20);
  const obj27 = { style: tmp6.footer, children: null };
  let tmp17Result2 = size.width > 0;
  if (tmp17Result2) {
    const size4 = {
      style: tmp6.footerLine,
      width: size.width,
      height: 1,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const obj28 = { children: null };
    const obj29 = { id: id1, x1: "0", y1: "0", x2: "1", y2: "0", children: null };
    const obj30 = { offset: "0", stopColor: token1, stopOpacity: 0 };
    const items7 = [closure_10(tmp10(8175).Stop, obj30), ,];
    const obj31 = { offset: "0.5", stopColor: token1, stopOpacity: 0.6 };
    items7[1] = closure_10(tmp10(8175).Stop, obj31);
    const obj32 = { offset: "1", stopColor: token1, stopOpacity: 0 };
    items7[2] = closure_10(tmp10(8175).Stop, obj32);
    obj29.children = items7;
    obj28.children = closure_11(tmp10(8175).LinearGradient, obj29);
    const items8 = [closure_10(tmp10(8175).Defs, obj28)];
    const size5 = { width: "100%", height: 0.3, fill: null };
    const _HermesInternal2 = HermesInternal;
    size5.fill = "url(#" + id1 + ")";
    items8[1] = closure_10(tmp10(8175).Rect, size5);
    size4.children = items8;
    tmp17Result2 = closure_11(tmp10(8175).Svg, size4);
  }
  const items9 = [tmp17Result2];
  const obj33 = { style: null, children: null };
  if (joined) {
    obj33.style = tmp6.member;
    const obj34 = {
      style: tmp6.avatars,
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const obj35 = {
      icon: guildIconURL,
      size: tmp10(6772).GuildIconSizes.SMALL_32,
      value: profile.name,
      selected: false,
      style: tmp6.smallIcon,
    };
    const items10 = [closure_10(tmp7(6772), obj35)];
    let tmp26Result2 = null != stateFromStores;
    if (tmp26Result2) {
      const obj36 = { style: tmp6.avatar, children: null };
      const obj37 = { source: null, style: null };
      const tmp7Result5 = tmp7(6022);
      obj37.source = tmp7(1416).getUserAvatarSource(stateFromStores, false, 32);
      obj37.style = tmp6.avatarImage;
      obj36.children = closure_10(tmp7Result5, obj37);
      tmp26Result2 = closure_10(closure_6, obj36);
      const tmp7Result6 = tmp7(1416);
    }
    items10[1] = tmp26Result2;
    obj34.children = items10;
    const items11 = [closure_11(closure_6, obj34)];
    const obj38 = { variant: "body-sm/semibold", color: "text-feedback-positive", lineClamp: 1, children: null };
    const intl5 = tmp10(1113).intl;
    obj38.children = intl5.string(tmp10(1113).t.IlqtL9);
    items11[1] = closure_10(tmp10(5826).Text, obj38);
    obj33.children = items11;
    let tmp31 = obj33;
    const tmp7Result4 = tmp7(6772);
  } else {
    function renderCount(children) {
      return refs(Text_Text.Text, {
        variant: "body-xs/semibold",
        color: "text-default",
        style: countText.countText,
        children,
      });
    }
    obj33.style = tmp6.counts;
    const obj39 = { style: tmp6.count, accessible: true, accessibilityLabel: null, children: null };
    const intl = tmp10(1113).intl;
    const obj40 = { membersOnline: profile.onlineCount };
    obj39.accessibilityLabel = intl.formatToPlainString(tmp10(1113).t["LC+S+m"], obj40);
    const obj41 = { style: null };
    const items12 = [,];
    ({ dot: arr11[0], onlineDot: arr11[1] } = tmp6);
    obj41.style = items12;
    const items13 = [closure_10(closure_6, obj41)];
    const obj42 = { variant: "body-xs/medium", color: "text-muted", style: tmp6.countText, children: null };
    const intl2 = tmp10(1113).intl;
    const obj43 = { count: profile.onlineCount, countHook: renderCount };
    obj42.children = intl2.format(tmp10(1113).t["4q108g"], obj43);
    items13[1] = closure_10(tmp10(5826).Text, obj42);
    obj39.children = items13;
    const items14 = [closure_11(closure_6, obj39)];
    const obj44 = { style: tmp6.count, accessible: true, accessibilityLabel: null, children: null };
    const intl3 = tmp10(1113).intl;
    const obj45 = { count: profile.memberCount };
    obj44.accessibilityLabel = intl3.formatToPlainString(tmp10(1113).t.zRl6XR, obj45);
    const obj46 = { style: tmp6.dot };
    const items15 = [closure_10(closure_6, obj46)];
    const obj47 = { variant: "body-xs/medium", color: "text-muted", style: tmp6.countText, children: null };
    const intl4 = tmp10(1113).intl;
    const obj48 = { count: profile.memberCount, countHook: renderCount };
    obj47.children = intl4.format(tmp10(1113).t["1DuiGd"], obj48);
    items15[1] = closure_10(tmp10(5826).Text, obj47);
    obj44.children = items15;
    items14[1] = closure_11(closure_6, obj44);
    obj33.children = items14;
    tmp31 = obj33;
  }
  items9[1] = closure_11(closure_6, tmp31);
  obj27.children = items9;
  items2[3] = closure_11(closure_6, obj27);
  obj10.children = items2;
  return closure_11(closure_6, obj10);
}
