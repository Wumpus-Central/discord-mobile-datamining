// discord_app/modules/quests/native/QuestJoinServer/QuestServerBlock.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AvatarUtilsDefault from "../../../../utils/AvatarUtils.tsx";
import GuildRecordUtils from "../../../../utils/GuildRecordUtils.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import LinearGradientDefault from "../../../../../_runtime/05873_LinearGradient.js";
import useThemeDefault from "../../../../hooks/useTheme.tsx";
import inlineStyles from "../../../../../_runtime/08189_inlineStyles.js";
import tinycolorDefault from "../../../../../_runtime/08445_tinycolor.js";
import useAvatarColorDefault from "../../../avatar/useAvatarColor.tsx";
import GuildProfileView from "../../../guild_profile/native/components/GuildProfileView.tsx";
import guild_profile_GuildProfileUtils from "../../../guild_profile/native/GuildProfileUtils.tsx";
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
function BannerGradient(profile) {
  const tmp = closure_12(true);
  const tmp2 = useThemeDefault();
  const token = useToken.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  const profilePrimaryColor = guild_profile_GuildProfileUtils.useProfilePrimaryColor(profile.profile, token);
  const obj3 = { style: tmp.bannerGradient, start: null, end: null, colors: null };
  obj3.start = GuildProfileView.DiagonalGradient.START;
  obj3.end = GuildProfileView.DiagonalGradient.END;
  const tmp5 = LinearGradientDefault;
  obj3.colors = GuildProfileView.getBackgroundForProfile(tmp2, profilePrimaryColor);
  return refs(tmp5, obj3);
}
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const Constants = fn(1071);
({ Fonts: closure_8, GuildFeatures: closure_9 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5315);
let closure_12 = createStyles.createStyles((arg0) => {
  const obj = {
    tile: {
      borderRadius: nativeDefault.space.PX_20,
      backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT,
      overflow: "hidden",
    },
    banner: { position: "absolute", top: 0, left: 0, right: 0, height: 100, resizeMode: "cover" },
    bannerGradient: { position: "absolute", top: 0, left: 0, right: 0, height: 100 },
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
  const memo = noop.useMemo(() => GuildRecordUtils.fromGuildProfile(profile), items);
  const QuestJoinServerBannerExperiment = profile(17440).QuestJoinServerBannerExperiment;
  const showBanner = QuestJoinServerBannerExperiment.useConfig({
    location: "quest_join_server_mobile_sheet",
  }).showBanner;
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
  const tmp7 = closure_12(showBanner);
  importDefault = tmp7;
  const guildIconURL = AvatarUtilsDefault.getGuildIconURL({ id: profile.id, icon: profile.icon, size: 64 });
  const obj6 = { id: profile.id, icon: profile.icon, size: 64 };
  const items1 = [UserStore];
  const stateFromStores = profile(504).useStateFromStores(items1, () => currentUser.getCurrentUser());
  const tmp2Result = profile(504);
  const token = profile(5837).useToken(nativeDefault.colors.BORDER_STRONG);
  const tmp2Result3 = profile(5837);
  const token1 = profile(5837).useToken(nativeDefault.colors.BORDER_SUBTLE);
  const id = noop.useId();
  const id1 = noop.useId();
  const tmp2Result4 = profile(5837);
  [size, c2] = noop.useState({ width: 0, height: 0 });
  const obj7 = {
    style: tmp7.tile,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout);
    },
    children: null,
  };
  if (showBanner) {
    if (null != guildDiscoverySplashURL) {
      const obj8 = { source: null, style: null, accessible: false, importantForAccessibility: "no-hide-descendants" };
      const obj9 = { uri: guildDiscoverySplashURL };
      obj8.source = obj9;
      obj8.style = tmp7.banner;
      let tmp23 = closure_10(tmp8(6042), obj8);
    } else {
      const obj10 = { profile };
      tmp23 = closure_10(BannerGradient, obj10);
    }
  } else {
    let tmp18 = null != profile.icon && null != guildIconURL;
    if (tmp18) {
      const obj11 = { iconUrl: guildIconURL };
      tmp18 = closure_10(IconGlow, obj11);
    }
    const items2 = [tmp18, , ,];
    let tmp16Result = size.width > 0 && size.height > 0;
    if (tmp16Result) {
      const size1 = {
        style: tmp7.edge,
        width: null,
        height: null,
        accessible: false,
        importantForAccessibility: "no-hide-descendants",
        children: null,
      };
      ({ width: obj14.width, height: obj14.height } = size);
      const obj12 = { children: null };
      const obj13 = { id, cx: "50%", cy: "0%", rx: "75%", ry: "55%", children: null };
      const obj15 = { offset: "0", stopColor: token, stopOpacity: 0.5 };
      const items3 = [closure_10(tmp2(8189).Stop, obj15), ,];
      const obj16 = { offset: "0.6", stopColor: token, stopOpacity: 0.2 };
      items3[1] = closure_10(tmp2(8189).Stop, obj16);
      const obj17 = { offset: "1", stopColor: token, stopOpacity: 0 };
      items3[2] = closure_10(tmp2(8189).Stop, obj17);
      obj13.children = items3;
      obj12.children = closure_11(tmp2(8189).RadialGradient, obj13);
      const items4 = [closure_10(tmp2(8189).Defs, obj12), ,];
      const size2 = { x: 0.5, y: 0.5, width: null, height: null, rx: null, stroke: null, strokeWidth: 1, fill: "none" };
      const _Math = Math;
      size2.width = Math.max(0, size.width - 1);
      const _Math2 = Math;
      size2.height = Math.max(0, size.height - 1);
      size2.rx = tmp8(575).space.PX_20 - 0.5;
      size2.stroke = token1;
      items4[1] = closure_10(tmp2(8189).Rect, size2);
      const size3 = { x: 0.5, y: 0.5, width: null, height: null, rx: null, stroke: null, strokeWidth: 1, fill: "none" };
      const _Math3 = Math;
      size3.width = Math.max(0, size.width - 1);
      const _Math4 = Math;
      size3.height = Math.max(0, size.height - 1);
      size3.rx = tmp8(575).space.PX_20 - 0.5;
      const _HermesInternal = HermesInternal;
      size3.stroke = "url(#" + id + ")";
      items4[2] = closure_10(tmp2(8189).Rect, size3);
      size1.children = items4;
      tmp16Result = closure_11(tmp2(8189).Svg, size1);
    }
    items2[1] = tmp16Result;
    const obj18 = { style: tmp7.body, children: null };
    const obj19 = {
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const obj20 = {
      icon: guildIconURL,
      size: tmp2(6793).GuildIconSizes.LARGE,
      value: profile.name,
      selected: false,
      style: tmp7.icon,
    };
    obj19.children = closure_10(tmp8(6793), obj20);
    const items5 = [closure_10(closure_6, obj19), ,];
    const obj21 = { style: tmp7.nameRow, children: null };
    const obj22 = {
      variant: "heading-lg/semibold",
      color: "text-strong",
      lineClamp: 2,
      style: tmp7.name,
      children: profile.name,
    };
    const items6 = [closure_10(tmp2(5846).Text, obj22)];
    const obj23 = { guild: memo, style: tmp7.badge };
    items6[1] = closure_10(tmp8(9483), obj23);
    obj21.children = items6;
    items5[1] = closure_11(closure_6, obj21);
    let tmp29Result = "" !== profile.description;
    if (tmp29Result) {
      const obj24 = {
        variant: "body-md/normal",
        color: "text-subtle",
        lineClamp: 3,
        style: tmp7.description,
        children: profile.description,
      };
      tmp29Result = closure_10(tmp2(5846).Text, obj24);
    }
    items5[2] = tmp29Result;
    obj18.children = items5;
    items2[2] = closure_11(closure_6, obj18);
    const obj25 = { style: tmp7.footer, children: null };
    let tmp16Result2 = size.width > 0;
    if (tmp16Result2) {
      const size4 = {
        style: tmp7.footerLine,
        width: size.width,
        height: 1,
        accessible: false,
        importantForAccessibility: "no-hide-descendants",
        children: null,
      };
      const obj26 = { children: null };
      const obj27 = { id: id1, x1: "0", y1: "0", x2: "1", y2: "0", children: null };
      const obj28 = { offset: "0", stopColor: token1, stopOpacity: 0 };
      const items7 = [closure_10(tmp2(8189).Stop, obj28), ,];
      const obj29 = { offset: "0.5", stopColor: token1, stopOpacity: 0.6 };
      items7[1] = closure_10(tmp2(8189).Stop, obj29);
      const obj30 = { offset: "1", stopColor: token1, stopOpacity: 0 };
      items7[2] = closure_10(tmp2(8189).Stop, obj30);
      obj27.children = items7;
      obj26.children = closure_11(tmp2(8189).LinearGradient, obj27);
      const items8 = [closure_10(tmp2(8189).Defs, obj26)];
      const size5 = { width: "100%", height: 0.3, fill: null };
      const _HermesInternal2 = HermesInternal;
      size5.fill = "url(#" + id1 + ")";
      items8[1] = closure_10(tmp2(8189).Rect, size5);
      size4.children = items8;
      tmp16Result2 = closure_11(tmp2(8189).Svg, size4);
    }
    const items9 = [tmp16Result2];
    const obj31 = { style: null, children: null };
    if (profile.joined) {
      obj31.style = tmp7.member;
      const obj32 = {
        style: tmp7.avatars,
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
        children: null,
      };
      const obj33 = {
        icon: guildIconURL,
        size: tmp2(6793).GuildIconSizes.SMALL_32,
        value: profile.name,
        selected: false,
        style: tmp7.smallIcon,
      };
      const items10 = [closure_10(tmp8(6793), obj33)];
      let tmp29Result2 = null != stateFromStores;
      if (tmp29Result2) {
        const obj34 = { style: tmp7.avatar, children: null };
        const obj35 = { source: null, style: null };
        const tmp8Result5 = tmp8(6042);
        obj35.source = tmp8(1418).getUserAvatarSource(stateFromStores, false, 32);
        obj35.style = tmp7.avatarImage;
        obj34.children = closure_10(tmp8Result5, obj35);
        tmp29Result2 = closure_10(closure_6, obj34);
        const tmp8Result6 = tmp8(1418);
      }
      items10[1] = tmp29Result2;
      obj32.children = items10;
      const items11 = [closure_11(closure_6, obj32)];
      const obj36 = { variant: "body-sm/semibold", color: "text-feedback-positive", lineClamp: 1, children: null };
      const intl5 = tmp2(1114).intl;
      obj36.children = intl5.string(tmp2(1114).t.IlqtL9);
      items11[1] = closure_10(tmp2(5846).Text, obj36);
      obj31.children = items11;
      let tmp34 = obj31;
      const tmp8Result4 = tmp8(6793);
    } else {
      function renderCount(children) {
        return refs(Text_Text.Text, {
          variant: "body-xs/semibold",
          color: "text-default",
          style: countText.countText,
          children,
        });
      }
      obj31.style = tmp7.counts;
      const obj37 = { style: tmp7.count, accessible: true, accessibilityLabel: null, children: null };
      const intl = tmp2(1114).intl;
      const obj38 = { membersOnline: profile.onlineCount };
      obj37.accessibilityLabel = intl.formatToPlainString(tmp2(1114).t["LC+S+m"], obj38);
      const obj39 = { style: null };
      const items12 = [,];
      ({ dot: arr11[0], onlineDot: arr11[1] } = tmp7);
      obj39.style = items12;
      const items13 = [closure_10(closure_6, obj39)];
      const obj40 = { variant: "body-xs/medium", color: "text-muted", style: tmp7.countText, children: null };
      const intl2 = tmp2(1114).intl;
      const obj41 = { count: profile.onlineCount, countHook: renderCount };
      obj40.children = intl2.format(tmp2(1114).t["4q108g"], obj41);
      items13[1] = closure_10(tmp2(5846).Text, obj40);
      obj37.children = items13;
      const items14 = [closure_11(closure_6, obj37)];
      const obj42 = { style: tmp7.count, accessible: true, accessibilityLabel: null, children: null };
      const intl3 = tmp2(1114).intl;
      const obj43 = { count: profile.memberCount };
      obj42.accessibilityLabel = intl3.formatToPlainString(tmp2(1114).t.zRl6XR, obj43);
      const obj44 = { style: tmp7.dot };
      const items15 = [closure_10(closure_6, obj44)];
      const obj45 = { variant: "body-xs/medium", color: "text-muted", style: tmp7.countText, children: null };
      const intl4 = tmp2(1114).intl;
      const obj46 = { count: profile.memberCount, countHook: renderCount };
      obj45.children = intl4.format(tmp2(1114).t["1DuiGd"], obj46);
      items15[1] = closure_10(tmp2(5846).Text, obj45);
      obj42.children = items15;
      items14[1] = closure_11(closure_6, obj42);
      obj31.children = items14;
      tmp34 = obj31;
    }
    items9[1] = closure_11(closure_6, tmp34);
    obj25.children = items9;
    items2[3] = closure_11(closure_6, obj25);
    obj7.children = items2;
    return closure_11(closure_6, obj7);
  }
  const tmp15 = _slicedToArray(noop.useState({ width: 0, height: 0 }), 2);
}
