// discord_app/modules/user_profile/native/TryItOutEditableTileBannerImageButton.tsx
import useDisplayProfileDefault from "../hooks/useDisplayProfile.tsx";
import EditableTileBannerImageButtonDefault from "EditableTileBannerImageButton.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserProfileSettingsStore from "../UserProfileSettingsStore.tsx";
import UserProfileStore from "../UserProfileStore.tsx";

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/TryItOutEditableTileBannerImageButton.tsx");

export default function TryItOutEditableTileBannerImageButton(user) {
  user = user.user;
  const tmp = useDisplayProfileDefault(user.id);
  items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [user.id];
  const stateFromStoresObject = user(504).useStateFromStoresObject(
    items,
    () => {
      const tryItOutChanges = UserProfileSettingsStore.getTryItOutChanges();
      const obj = {
        tryItOutBanner: tryItOutChanges.tryItOutBanner,
        tryItOutAvatar: tryItOutChanges.tryItOutAvatar,
        tryItOutThemeColors: tryItOutChanges.tryItOutThemeColors,
        pendingAccentColor: UserProfileSettingsStore.getPendingChanges().pendingAccentColor,
        currentProfileBanner: null,
      };
      const userProfile = UserProfileStore.getUserProfile(user.id);
      let banner;
      if (userProfile != null) {
        banner = userProfile.banner;
      }
      obj.currentProfileBanner = banner;
      return obj;
    },
    items1,
  );
  ({ tryItOutBanner, tryItOutAvatar, tryItOutThemeColors, pendingAccentColor, currentProfileBanner } =
    stateFromStoresObject);
  let obj = user(504);
  const obj3 = {
    user,
    displayProfile: tmp,
    pendingAvatarSrc: null,
    pendingAccentColor: null,
    pendingThemeColors: null,
  };
  const obj2 = user(9082);
  obj3.pendingAvatarSrc = user(9079).getPendingAvatarSrc({ userId: user.id, image: tryItOutAvatar });
  obj3.pendingAccentColor = pendingAccentColor;
  obj3.pendingThemeColors = tryItOutThemeColors;
  const userProfileBannerColor = obj2.useUserProfileBannerColor(obj3);
  const obj6 = {
    displayProfile: tmp,
    bannerChange: tryItOutBanner,
    bannerColor: userProfileBannerColor,
    accessibilityValue: null,
    onPress: null,
  };
  const obj4 = user(9079);
  const obj5 = { userId: user.id, image: tryItOutAvatar };
  obj6.accessibilityValue = user(17049).getBannerAccessibleValue(tryItOutBanner, currentProfileBanner);
  obj6.onPress = user.onPress;
  return (
    <tmp4
      displayProfile={tmp}
      bannerChange={tryItOutBanner}
      bannerColor={userProfileBannerColor}
      accessibilityValue={null}
      onPress={null}
    />
  );
}
