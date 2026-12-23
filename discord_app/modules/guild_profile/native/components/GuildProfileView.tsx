// discord_app/modules/guild_profile/native/components/GuildProfileView.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AvatarUtilsDefault from "../../../../utils/AvatarUtils.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import GuildRecordUtils from "../../../../utils/GuildRecordUtils.tsx";
import themes from "../../../../design/utils/shared/themes.tsx";
import native from "../../../../../discord_common/js/packages/design/native.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import LinearGradientDefault from "../../../../../_runtime/05952_LinearGradient.js";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import useThemeDefault from "../../../../hooks/useTheme.tsx";
import utils_getDevicePixelRatioDefault from "../../../../utils/getDevicePixelRatio.web.tsx";
import guild_profile_GuildProfileUtils from "../GuildProfileUtils.tsx";
import GuildProfileHeaderDefault from "GuildProfileHeader.tsx";
import GuildProfileGamesDefault from "GuildProfileGames.tsx";
import GuildProfileTraitsDefault from "GuildProfileTraits.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../../stores/GuildStore.tsx";

require = fn;
function GuildProfileBackground(guildProfile) {
  guildProfile = guildProfile.guildProfile;
  items = [GuildStore];
  const stateFromStores = guildProfile(504).useStateFromStores(items, () => {
    let guild = GuildStore.getGuild(guildProfile.id);
    if (guild == null) {
      guild = GuildRecordUtils.fromGuildProfile(guildProfile);
    }
    const features = guild.features;
    return features.has(GuildFeatures.DISCOVERABLE);
  });
  if (stateFromStores) {
    if (null != guildProfile.customBanner) {
      const obj2 = { id: null, splash: null, size: null };
      ({ id: obj3.id, customBanner: obj3.splash } = guildProfile);
      obj2.size = utils_getDevicePixelRatioDefault() * useWindowDimensionsDefault().width;
      const guildDiscoverySplashSource = AvatarUtilsDefault.getGuildDiscoverySplashSource(obj2);
      const obj4 = { style: tmp4.imageBanner, source: guildDiscoverySplashSource };
      return closure_7(FastImageDefault, obj4);
    }
  }
  return closure_7(GuildProfileGradient, { guildProfile });
}
function GuildProfileGradient(guildProfile) {
  const tmp = styles();
  const tmp2 = useThemeDefault();
  const token = useToken.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  const profilePrimaryColor = guild_profile_GuildProfileUtils.useProfilePrimaryColor(guildProfile.guildProfile, token);
  const obj3 = { style: tmp.colorBanner, start: frozen.START, end: frozen.END, colors: null };
  items = [profilePrimaryColor];
  const tmp6 = LinearGradientDefault;
  const obj5 = native;
  if (isThemeDarkResult) {
    let brightenColorResult = obj5.brightenColor(profilePrimaryColor, 0.8);
  } else {
    brightenColorResult = obj5.darkenColor(profilePrimaryColor, 0.8);
  }
  items[1] = brightenColorResult;
  obj3.colors = items;
  return metroImportDefault(tmp6, obj3);
}
const View = fn(17).View;
const GuildFeatures = fn(1071).GuildFeatures;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  container: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
  colorBanner: { height: 140, width: "100%" },
  imageBanner: { height: 140, width: "100%", resizeMode: "cover" },
  body: { marginTop: 12, paddingHorizontal: 16, gap: 16 },
  error: { display: "flex", flexDirection: "row", alignItems: "center", gap: 8 },
  buttonContainer: { marginTop: 160 },
  header: { paddingHorizontal: 16, marginTop: -32, display: "flex", flexDirection: "column", gap: 0 },
  avatarBackground: null,
  restrictedAcronym: null,
};
let size = {
  width: 86,
  height: 86,
  borderRadius: 28.666666666666668,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  overflow: "hidden",
};
obj2.avatarBackground = size;
obj2.restrictedAcronym = { fontSize: 24 };
const styles = createStyles.createStyles(obj2);
const frozen = Object.freeze({ START: { x: 0, y: 1 }, END: { x: 1.5, y: 0 } });
size = fn(2);
const result = size.fileFinishedImporting("modules/guild_profile/native/components/GuildProfileView.tsx");

export default function GuildProfileView(disableNameNavigation) {
  const guildProfile = disableNameNavigation.guildProfile;
  let banner = disableNameNavigation.banner;
  const tmp = styles();
  items = [guildProfile];
  const obj = { style: tmp.container, children: null };
  const memo = noop.useMemo(() => {
    if (null == guildProfile) {
      return null;
    } else {
      ({ id: obj2.id, icon: obj2.icon } = guildProfile);
      const guildIconSource = AvatarUtilsDefault.getGuildIconSource({
        id: null,
        icon: null,
        size: 96,
        canAnimate: true,
      });
      let uri = null;
      if (typeof guildIconSource !== "number") {
        uri = guildIconSource.uri;
      }
      return uri;
    }
  }, items);
  if (banner == null) {
    const obj2 = { guildProfile };
    banner = closure_7(GuildProfileBackground, obj2);
  }
  const items1 = [
    banner,
    closure_7(GuildProfileHeaderDefault, {
      profile: guildProfile,
      guildIconSource: memo,
      disableNameNavigation: disableNameNavigation.disableNameNavigation,
    }),
  ];
  const obj3 = { style: tmp.body, children: null };
  let tmp7Result = null != guildProfile.description;
  if (tmp7Result) {
    tmp7Result = guildProfile.description.length > 0;
  }
  if (tmp7Result) {
    const obj4 = { variant: "body-md/medium", color: "text-subtle", children: guildProfile.description };
    tmp7Result = closure_7(guildProfile(5925).Text, obj4);
  }
  const items2 = [
    tmp7Result,
    closure_7(GuildProfileGamesDefault, { profile: guildProfile }),
    closure_7(GuildProfileTraitsDefault, { profile: guildProfile }),
  ];
  obj3.children = items2;
  items1[2] = closure_8(View, obj3);
  obj.children = items1;
  return closure_8(View, obj);
}
export function getBackgroundForProfile(theme, profilePrimaryColor) {
  items = [profilePrimaryColor];
  const obj2 = native;
  if (isThemeDarkResult) {
    let brightenColorResult = obj2.brightenColor(profilePrimaryColor, 0.8);
  } else {
    brightenColorResult = obj2.darkenColor(profilePrimaryColor, 0.8);
  }
  items[1] = brightenColorResult;
  return items;
}
export const useStyles = styles;
export const DiagonalGradient = frozen;
