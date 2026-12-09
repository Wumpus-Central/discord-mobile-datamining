// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileBannerImageButton.tsx
import useAnalyticsLocationsDefault from "../../../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../../../app_analytics/AnalyticsLocation.tsx";
import useOpenChangeBannerActionSheetDefault from "../../../../user_profile/hooks/native/useOpenChangeBannerActionSheet.tsx";
import EditableTileBannerImageButtonDefault from "../../../../user_profile/native/EditableTileBannerImageButton.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserProfileSettingsStore from "../../../../user_profile/UserProfileSettingsStore.tsx";
import UserProfileStore from "../../../../user_profile/UserProfileStore.tsx";

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileBannerImageButton.tsx",
);

export default function UserProfileEditableTileBannerImageButton(disabled) {
  const user = disabled.user;
  const tmp = useAnalyticsLocationsDefault;
  items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [user.id];
  const stateFromStoresObject = user(504).useStateFromStoresObject(
    items,
    () => {
      const obj = {
        pendingBanner: UserProfileSettingsStore.getPendingChanges().pendingBanner,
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
  ({ pendingBanner, currentProfileBanner } = stateFromStoresObject);
  const obj2 = {
    user,
    analyticsLocations: tmp(AnalyticsLocationDefault.EDIT_BANNER).analyticsLocations,
    showRemoveBanner: null,
  };
  let obj = user(504);
  const tmp3 = useOpenChangeBannerActionSheetDefault;
  obj2.showRemoveBanner = user(8670).showRemoveBanner(pendingBanner, currentProfileBanner);
  const obj3 = user(8670);
  const tmp3Result = tmp3(obj2);
  return jsx(EditableTileBannerImageButtonDefault, {
    userId: user.id,
    bannerChange: pendingBanner,
    currentProfileBanner,
    onPress: tmp3(obj2),
    disabled: disabled.disabled,
  });
}
