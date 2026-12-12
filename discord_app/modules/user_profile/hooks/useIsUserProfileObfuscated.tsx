// === Module 11894: useIsUserProfileObfuscated ===

// Module 11894 (useIsUserProfileObfuscated)
import UserProfileStore from "UserProfileStore" /* 7852 */;

const require = globalThis.__r;

const require = fn;
function getIsUserProfileObfuscated(user, userProfile) {
  let bio;
  if (userProfile != null) {
    bio = userProfile.bio;
  }
  let tmp2 = "" === bio;
  if (tmp2) {
    let pronouns;
    if (userProfile != null) {
      pronouns = userProfile.pronouns;
    }
    tmp2 = "" === pronouns;
  }
  if (tmp2) {
    let banner;
    if (userProfile != null) {
      banner = userProfile.banner;
    }
    tmp2 = undefined === banner;
  }
  if (tmp2) {
    let accentColor;
    if (userProfile != null) {
      accentColor = userProfile.accentColor;
    }
    tmp2 = undefined === accentColor;
  }
  if (tmp2) {
    tmp2 = user.flags === user.publicFlags;
  }
  if (tmp2) {
    let badges;
    if (userProfile != null) {
      badges = userProfile.badges;
    }
    let tmp8 = null == badges;
    if (!tmp8) {
      let length;
      if (userProfile != null) {
        const badges1 = userProfile.badges;
        if (badges1 != null) {
          length = badges1.length;
        }
      }
      tmp8 = 0 === length;
    }
    tmp2 = tmp8;
  }
  return tmp2;
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/hooks/useIsUserProfileObfuscated.tsx");

export default function useIsUserProfileObfuscated(user) {
  _require = user;
  items = [UserProfileStore];
  return getIsUserProfileObfuscated(user, require("initialize").useStateFromStores(items, () => UserProfileStore.getUserProfile(user.id)));
};
export { getIsUserProfileObfuscated };