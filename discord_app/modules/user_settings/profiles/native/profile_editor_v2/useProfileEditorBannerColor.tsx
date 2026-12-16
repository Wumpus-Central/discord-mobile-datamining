// discord_app/modules/user_settings/profiles/native/profile_editor_v2/useProfileEditorBannerColor.tsx
import UserProfileSettingsStore from "../../../../user_profile/UserProfileSettingsStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/useProfileEditorBannerColor.tsx",
);

export default function useProfileEditorBannerColor(id, displayProfile, arg2) {
  _require = arg2;
  items = [UserProfileSettingsStore];
  const items1 = [arg2];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items,
    () => {
      const pendingChanges = UserProfileSettingsStore.getPendingChanges(closure_0);
      return {
        pendingAvatar: pendingChanges.pendingAvatar,
        pendingAccentColor: pendingChanges.pendingAccentColor,
        pendingThemeColors: pendingChanges.pendingThemeColors,
      };
    },
    items1,
  );
  ({ pendingAvatar, pendingAccentColor, pendingThemeColors } = stateFromStoresObject);
  const obj = require("initialize");
  const tmp = _require;
  const pendingAvatarSrc = require("RecentAvatarUtils").getPendingAvatarSrc({ userId: id.id, image: pendingAvatar });
  const obj2 = require("RecentAvatarUtils");
  const obj3 = { userId: id.id, image: pendingAvatar };
  const obj5 = { user: id, guildId: null, pendingAvatarSrc: null };
  let guildId;
  if (displayProfile != null) {
    guildId = displayProfile.guildId;
  }
  obj5.guildId = guildId;
  obj5.pendingAvatarSrc = pendingAvatarSrc;
  const userProfileBannerBackgroundColor =
    require("profile_customization/ProfileCustomizationUtils").useUserProfileBannerBackgroundColor(obj5);
  const obj6 = { bannerColor: null, automaticColor: null, pendingAvatarSrc: null };
  const obj4 = require("profile_customization/ProfileCustomizationUtils");
  obj6.bannerColor = tmp(8968).getUserProfileBannerColor({
    displayProfile,
    pendingAccentColor,
    pendingThemeColors,
    automaticColor: userProfileBannerBackgroundColor,
  });
  obj6.automaticColor = userProfileBannerBackgroundColor;
  obj6.pendingAvatarSrc = pendingAvatarSrc;
  return obj6;
}
