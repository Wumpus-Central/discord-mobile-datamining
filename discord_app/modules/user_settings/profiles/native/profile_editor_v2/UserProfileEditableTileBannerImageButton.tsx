// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileBannerImageButton.tsx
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
  ({ user, guildId } = disabled);
  const id = user.id;
  let obj = id(8882)(id, guildId);
  const tmp3 = id(7734);
  items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [guildId, id];
  const stateFromStoresObject = guildId(504).useStateFromStoresObject(
    items,
    () => {
      const obj = {
        pendingBanner: UserProfileSettingsStore.getPendingChanges(guildId).pendingBanner,
        currentProfileBanner: null,
      };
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
    },
    items1,
  );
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
    const bannerAccessibleValue = guildId(16932).getBannerAccessibleValue(pendingBanner, currentProfileBanner);
    const obj3 = {
      user,
      guildId,
      analyticsLocations: tmp3(id(7761).EDIT_BANNER).analyticsLocations,
      showRemoveBanner: null,
    };
    const tmp4Result = guildId(16932);
    const tmpResult = tmp(16886);
    obj3.showRemoveBanner = guildId(8795).showRemoveBanner(pendingBanner, currentProfileBanner);
    const tmp4Result2 = guildId(8795);
    const obj4 = {
      displayProfile: obj,
      bannerChange: pendingBanner,
      bannerColor: id(16941)(user, obj, guildId).bannerColor,
      accessibilityValue: bannerAccessibleValue,
      onPress: tmpResult(obj3),
      disabled: disabled.disabled,
    };
    return jsx(tmp(16942), {
      displayProfile: obj,
      bannerChange: pendingBanner,
      bannerColor: id(16941)(user, obj, guildId).bannerColor,
      accessibilityValue: bannerAccessibleValue,
      onPress: tmpResult(obj3),
      disabled: disabled.disabled,
    });
  }
  const obj2 = guildId(504);
}
