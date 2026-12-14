// === Module 16688: TryItOutEditableTileBannerImageButton ===

// Module 16688 (TryItOutEditableTileBannerImageButton)
import useDisplayProfileDefault from "useDisplayProfile" /* 8810 */;
import EditableTileBannerImageButtonDefault from "EditableTileBannerImageButton" /* 16626 */;
import noop from "module_19" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8717 */;
import UserProfileStore from "UserProfileStore" /* 7852 */;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/TryItOutEditableTileBannerImageButton.tsx");

export default function TryItOutEditableTileBannerImageButton(user) {
  user = user.user;
  const tmp = useDisplayProfileDefault(user.id);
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
  const tryItOutBanner = stateFromStoresObject.tryItOutBanner;
  const obj2 = { displayProfile: tmp, bannerChange: tryItOutBanner, accessibilityValue: null, onPress: null };
  let obj = user(504);
  obj2.accessibilityValue = user(16619).getBannerAccessibleValue(tryItOutBanner, stateFromStoresObject.currentProfileBanner);
  obj2.onPress = user.onPress;
  return <tmp3 displayProfile={tmp} bannerChange={tryItOutBanner} accessibilityValue={null} onPress={null} />;
};