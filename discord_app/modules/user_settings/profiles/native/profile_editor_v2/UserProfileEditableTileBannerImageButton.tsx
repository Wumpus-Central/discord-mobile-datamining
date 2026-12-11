// === Module 16592: UserProfileEditableTileBannerImageButton ===

// Module 16592 (UserProfileEditableTileBannerImageButton)
import noop from "module_19" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8711 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileBannerImageButton.tsx");

export default function UserProfileEditableTileBannerImageButton(disabled) {
  ({ user, guildId } = disabled);
  const id = user.id;
  let obj = guildId(8804)(id, guildId);
  const tmp3 = guildId(7666);
  items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [guildId, id];
  const stateFromStoresObject = id(504).useStateFromStoresObject(items, () => {
    const obj = { pendingBanner: UserProfileSettingsStore.getPendingChanges(guildId).pendingBanner, currentProfileBanner: null };
    if (null != guildId) {
      const guildMemberProfile = UserProfileStore.getGuildMemberProfile(id, guildId);
      let banner1;
      if (guildMemberProfile != null) {
        banner1 = guildMemberProfile.banner;
      }
      let banner = banner1;
    } else {
      const userProfile = UserProfileStore.getUserProfile(id);
      if (userProfile != null) {
        banner = userProfile.banner;
      }
    }
    obj.currentProfileBanner = banner;
    return obj;
  }, items1);
  ({ pendingBanner, currentProfileBanner } = stateFromStoresObject);
  if (null != guildId) {
    let flag;
    if (obj != null) {
      flag = obj.isUsingGuildMemberBanner();
    }
    if (flag == null) {
      flag = false;
    }
  }
  if (null === pendingBanner) {
    const bannerAccessibleValue = tmp4(16586).getBannerAccessibleValue(pendingBanner, currentProfileBanner);
    const obj3 = { user, guildId, analyticsLocations: tmp3(guildId(7693).EDIT_BANNER).analyticsLocations, showRemoveBanner: null };
    const tmp4Result = tmp4(16586);
    const tmpResult = guildId(16538);
    obj3.showRemoveBanner = tmp4(8717).showRemoveBanner(pendingBanner, currentProfileBanner);
    const tmp4Result2 = tmp4(8717);
    const obj4 = { displayProfile: obj, bannerChange: pendingBanner, accessibilityValue: bannerAccessibleValue, onPress: tmpResult(obj3), disabled: disabled.disabled };
    return jsx(guildId(16593), { displayProfile: obj, bannerChange: pendingBanner, accessibilityValue: bannerAccessibleValue, onPress: tmpResult(obj3), disabled: disabled.disabled });
  }
  const obj2 = id(504);
};