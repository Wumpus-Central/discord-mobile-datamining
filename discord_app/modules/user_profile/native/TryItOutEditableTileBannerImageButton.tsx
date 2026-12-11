// === Module 16633: TryItOutEditableTileBannerImageButton ===

// Module 16633 (TryItOutEditableTileBannerImageButton)
import EditableTileBannerImageButtonDefault from "EditableTileBannerImageButton" /* 16575 */;
import noop from "module_19" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8700 */;
import UserProfileStore from "UserProfileStore" /* 7842 */;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/TryItOutEditableTileBannerImageButton.tsx");

export default function TryItOutEditableTileBannerImageButton(onPress) {
  const user = onPress.user;
  items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [user.id];
  const stateFromStoresObject = user(504).useStateFromStoresObject(items, () => {
    const obj = { tryItOutBanner: UserProfileSettingsStore.getTryItOutChanges().tryItOutBanner, currentProfileBanner: null };
    const userProfile = UserProfileStore.getUserProfile(user.id);
    let banner;
    if (userProfile != null) {
      banner = userProfile.banner;
    }
    obj.currentProfileBanner = banner;
    return obj;
  }, items1);
  ({ tryItOutBanner, currentProfileBanner } = stateFromStoresObject);
  return jsx(EditableTileBannerImageButtonDefault, { userId: user.id, bannerChange: tryItOutBanner, currentProfileBanner, onPress: onPress.onPress });
};