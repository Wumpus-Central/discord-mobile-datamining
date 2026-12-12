// discord_app/modules/guild_home/native/components/GuildFeedBanner.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import AvatarUtilsDefault from "../../../../utils/AvatarUtils.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../../design/animation/reanimated/timing/timingPresets.tsx";
import GuildPopoutActionCreators from "../../../guild_profile/GuildPopoutActionCreators.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildPopoutStore from "../../../guild_profile/GuildPopoutStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";

require = fn;
function GuildFeedBanner(guild) {
  guild = guild.guild;
  _require = guild;
  let description = guild.description;
  ({ hideDescription, hideMemberCount } = guild);
  const tmp = closure_11();
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  let obj = require("../../../../../_runtime/metro/01659__.js");
  items = [closure_12, sharedValue];
  _require = undefined;
  [tmp5, tmp6] = items;
  class GuildFeedBannerTsx1 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items1 = [tmp6];
  GuildFeedBannerTsx1.__closure = items1;
  GuildFeedBannerTsx1.__workletHash = 17188862726401;
  GuildFeedBannerTsx1.__initData = tmp5;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(GuildFeedBannerTsx1);
  const bound = Math.max(0.22 * sharedValue(1500)().height, closure_7);
  const items2 = [guild];
  let obj2 = require("../../../../../_runtime/metro/01659__.js");
  const effect = noop.useEffect(() => {
    const guildForPopout = GuildPopoutActionCreators.fetchGuildForPopout(_undefined.id);
  }, items2);
  const items3 = [guild];
  const memo = noop.useMemo(() => {
    const features = _undefined.features;
    let hasItem = features.has(GuildFeatures.ANIMATED_BANNER);
    if (hasItem) {
      hasItem = !PlatformUtils.isAndroid();
    }
    let guildBannerSource = null;
    if (null != _undefined.banner) {
      ({ id: obj3.id, banner: obj3.banner } = _undefined);
      guildBannerSource = AvatarUtilsDefault.getGuildBannerSource({ id: null, banner: null }, hasItem);
      const obj7 = { id: null, banner: null };
    }
    let guildHomeHeaderSource = guildBannerSource;
    if (null != _undefined) {
      guildHomeHeaderSource = guildBannerSource;
      if (null != _undefined.homeHeader) {
        ({ id: obj5.id, homeHeader: obj5.homeHeader } = _undefined);
        guildHomeHeaderSource = AvatarUtilsDefault.getGuildHomeHeaderSource({ id: null, homeHeader: null });
        const obj8 = { id: null, homeHeader: null };
      }
    }
    return guildHomeHeaderSource;
  }, items3);
  if (description == null) {
    description = guild.description;
  }
  const tmp10 = sharedValue(6050)();
  const guildBadgeSource = require("GuildBadge").getGuildBadgeSource(guild);
  const tmp2Result = require("GuildBadge");
  const items4 = [GuildPopoutStore];
  const items5 = [guild];
  const discoverableGuild = require("initialize").useStateFromStoresObject(
    items4,
    () => ({ discoverableGuild: GuildPopoutStore.getGuild(_undefined.id) }),
    items5,
  ).discoverableGuild;
  const obj3 = { style: tmp.container, children: null };
  const tmp2Result3 = require("initialize");
  let obj4 = { style: null, children: null };
  const items6 = [{ height: bound, width: "100%" }, animatedStyle];
  obj4.style = items6;
  const obj5 = { style: tmp.bannerImage, source: null, onLoad: null };
  if (memo != null) {
    obj5.source = memo;
    obj5.onLoad = function handleLoad() {
      const result = sharedValue.set(timing_timing.withTiming(1, timingPresets.timingSlow));
    };
    obj4.children = closure_9(tmp19, obj5);
    const items7 = [closure_9(tmp8(1659).View, obj4)];
    const obj6 = { style: null, children: null };
    const items8 = [,];
    ({ headerContainer: arr9[0], headerBorder: arr9[1] } = tmp);
    obj6.style = items8;
    let obj7 = { style: null, children: null };
    const items9 = [tmp.content];
    let obj8 = { width: tmp15, marginTop: -32 };
    items9[1] = obj8;
    obj7.style = items9;
    const obj9 = { style: tmp.guildIconContainer, children: null };
    const obj10 = { style: tmp.avatar, guild, size: null, animate: true };
    tmp8(6708);
    obj10.size = tmp2(6708).GuildIconSizes.XLARGE;
    class GuildFeedBannerTsx1 {
      constructor() {
        obj = { opacity: closure_0.get() };
        return obj;
      }
    }
    const items10 = [closure_9(View, obj9), , ,];
    const obj11 = { style: tmp.textContainer, children: null };
    const obj12 = {
      lineClamp: 1,
      variant: "heading-xl/semibold",
      color: "mobile-text-heading-primary",
      style: tmp.title,
      children: guild.name,
    };
    const items11 = [closure_9(tmp2(5762).Heading, obj12)];
    let tmp18Result = null;
    if (null != guildBadgeSource) {
      const obj13 = { style: tmp.icon, source: guildBadgeSource, disableColor: true };
      tmp18Result = closure_9(tmp2(1188).Icon, obj13);
    }
    items11[1] = tmp18Result;
    obj11.children = items11;
    items10[1] = closure_10(View, obj11);
    let tmp18Result2 = null;
    if (null != description) {
      const obj14 = { style: tmp.description, variant: "body-sm/medium", color: "text-default", children: description };
      tmp18Result2 = closure_9(tmp2(5762).Text, obj14);
    }
    items10[2] = tmp18Result2;
    let tmp16Result4 = null != discoverableGuild && !hideMemberCount;
    if (tmp16Result4) {
      const obj15 = { style: tmp.memberInfo, children: null };
      let features = discoverableGuild.features;
      let tmp16Result = null;
      if (features.has(GuildFeatures.DISCOVERABLE)) {
        const obj16 = {
          style: tmp.publicInfo,
          accessibilityRole: "button",
          onPress() {
            const obj2 = { text: null, icon: null };
            const intl = _undefined(1113).intl;
            obj2.text = intl.string(_undefined(1113).t.O8lDI2);
            obj2.icon = _undefined(11807).ExperimentalWebIcon;
            sharedValue(5953).open("DISCOVERABLE_GUILD_HEADER_PUBLIC_INFO", obj2);
          },
          children: null,
        };
        const obj17 = {
          size: "custom",
          color: tmp8(575).colors.BADGE_INVERTED_BACKGROUND,
          secondaryColor: tmp8(575).colors.BADGE_INVERTED_TEXT,
          style: tmp.publicIcon,
        };
        const items12 = [closure_9(tmp2(9395).ExperimentalWebBadgeIcon, obj17)];
        const obj18 = { variant: "body-xs/medium", color: "text-default", children: null };
        let intl = tmp2(1113).intl;
        obj18.children = intl.string(tmp2(1113).t["B/vjCu"]);
        items12[1] = closure_9(tmp2(5762).Text, obj18);
        obj16.children = items12;
        tmp16Result = closure_10(tmp2(6866).PressableOpacity, obj16);
      }
      const items13 = [tmp16Result];
      let tmp16Result3 = null;
      if (null != discoverableGuild.presenceCount) {
        tmp16Result3 = null;
        if (null != discoverableGuild.memberCount) {
          const obj19 = { children: null };
          const obj20 = { style: tmp.dotOnline };
          const items14 = [closure_9(View, obj20)];
          const obj21 = { variant: "body-xs/medium", color: "text-default", children: null };
          const intl2 = tmp2(1113).intl;
          ({ presenceCount: obj25.online, memberCount: obj25.offline } = discoverableGuild);
          obj21.children = intl2.format(tmp2(1113).t.QCNv6P, { online: null, offline: null });
          items14[1] = closure_9(tmp2(5762).Text, obj21);
          obj19.children = items14;
          tmp16Result3 = closure_10(noop.Fragment, obj19);
          const obj22 = { online: null, offline: null };
        }
      }
      items13[1] = tmp16Result3;
      obj15.children = items13;
      tmp16Result4 = closure_10(View, obj15);
    }
    items10[3] = tmp16Result4;
    obj7.children = items10;
    obj6.children = closure_10(View, obj7);
    items7[1] = closure_9(View, obj6);
    obj3.children = items7;
    return closure_10(View, obj3);
  } else {
    if (tmp2Result4.isThemeDark(tmp10)) {
      let tmp8Result2 = tmp8(19037);
    } else {
      tmp8Result2 = tmp8(19038);
    }
    tmp2Result4 = tmp2(5251);
  }
  tmp15 = sharedValue(19036)();
}
const View = fn(17).View;
const GuildFeedConstants = fn(19035);
({ GUILD_FEED_MIN_BANNER_HEIGHT: metroImportDefault, GUILD_FEED_CARD_MARGIN_HORIZONTAL } = GuildFeedConstants);
const GuildFeatures = fn(1071).GuildFeatures;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5244);
let obj = {
  avatar: null,
  container: null,
  bannerImage: null,
  description: null,
  textContainer: null,
  content: null,
  icon: null,
  headerContainer: null,
  headerBorder: null,
  guildIconContainer: null,
  dotOnline: null,
  publicInfo: null,
  publicIcon: null,
  memberInfo: null,
  title: null,
};
let size = { borderRadius: nativeDefault.radii.lg, height: 64, width: 64 };
obj.avatar = size;
obj.container = { paddingBottom: 24, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj.bannerImage = { width: "100%", height: "100%" };
obj.description = { marginTop: 4 };
obj.textContainer = { marginTop: GUILD_FEED_CARD_MARGIN_HORIZONTAL, alignItems: "center", flexDirection: "row" };
obj.content = { width: "100%" };
obj.icon = { marginLeft: 8 };
let obj3 = { paddingBottom: 24, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj.headerContainer = { alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let obj4 = { alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj.headerBorder = {
  borderTopRightRadius: nativeDefault.radii.lg,
  borderTopLeftRadius: nativeDefault.radii.lg,
  marginTop: -16,
};
let obj5 = {
  borderTopRightRadius: nativeDefault.radii.lg,
  borderTopLeftRadius: nativeDefault.radii.lg,
  marginTop: -16,
};
obj.guildIconContainer = {
  padding: 4,
  borderRadius: nativeDefault.radii.lg,
  alignSelf: "flex-start",
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
const size1 = {
  width: 4,
  height: 4,
  borderRadius: nativeDefault.radii.xs,
  marginRight: 4,
  backgroundColor: nativeDefault.unsafe_rawColors.GREEN_360,
};
obj.dotOnline = size1;
obj.publicInfo = { flexDirection: "row", alignItems: "center", marginRight: 12 };
obj.publicIcon = { marginRight: 4, width: 14, height: 14 };
obj.memberInfo = { marginTop: 4, flexDirection: "row", alignItems: "center" };
obj.title = { maxWidth: "90%" };
let closure_11 = createStyles.createStyles(obj);
let closure_12 = {
  code: "(function GuildFeedBannerTsx1(){let[opacity]=this.__closure;return{opacity:opacity.get()};})",
};
let obj6 = {
  padding: 4,
  borderRadius: nativeDefault.radii.lg,
  alignSelf: "flex-start",
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
size = fn(2);
let result = size.fileFinishedImporting("modules/guild_home/native/components/GuildFeedBanner.tsx");

export default noop.memo(function GuildFeedBannerContainer(guildId) {
  guildId = guildId.guildId;
  ({ description, hideDescription, hideMemberCount } = guildId);
  items = [GuildStore];
  const stateFromStores = guildId(504).useStateFromStores(items, () => GuildStore.getGuild(guildId));
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { guild: stateFromStores, description, hideDescription, hideMemberCount };
    tmp2 = closure_9(GuildFeedBanner, obj2);
  }
  return tmp2;
});
