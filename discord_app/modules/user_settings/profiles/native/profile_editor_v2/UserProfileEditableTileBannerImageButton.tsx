// === Module 16574: UserProfileEditableTileBannerImageButton ===

// Module 16574 (UserProfileEditableTileBannerImageButton)
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7661 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7688 */;
import useOpenChangeBannerActionSheetDefault from "useOpenChangeBannerActionSheet" /* 16520 */;
import EditableTileBannerImageButtonDefault from "EditableTileBannerImageButton" /* 16575 */;
import noop from "module_19" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8700 */;
import UserProfileStore from "UserProfileStore" /* 7842 */;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileBannerImageButton.tsx");

export default function UserProfileEditableTileBannerImageButton(disabled) {
  const user = disabled.user;
  const tmp = useAnalyticsLocationsDefault;
  items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [user.id];
  const stateFromStoresObject = user(504).useStateFromStoresObject(items, () => {
    const obj = { pendingBanner: UserProfileSettingsStore.getPendingChanges().pendingBanner, currentProfileBanner: null };
    const userProfile = UserProfileStore.getUserProfile(user.id);
    let banner;
    if (userProfile != null) {
      banner = userProfile.banner;
    }
    obj.currentProfileBanner = banner;
    return obj;
  }, items1);
  ({ pendingBanner, currentProfileBanner } = stateFromStoresObject);
  const obj2 = { user, analyticsLocations: tmp(AnalyticsLocationDefault.EDIT_BANNER).analyticsLocations, showRemoveBanner: null };
  let obj = user(504);
  const tmp3 = useOpenChangeBannerActionSheetDefault;
  obj2.showRemoveBanner = user(8706).showRemoveBanner(pendingBanner, currentProfileBanner);
  const obj3 = user(8706);
  const tmp3Result = tmp3(obj2);
  return jsx(EditableTileBannerImageButtonDefault, { userId: user.id, bannerChange: pendingBanner, currentProfileBanner, onPress: tmp3(obj2), disabled: disabled.disabled });
};