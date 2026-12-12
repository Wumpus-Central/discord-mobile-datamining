// === Module 16590: UserProfileEditorV2Route ===

// Module 16590 (UserProfileEditorV2Route)
import Constants from "Constants" /* 8790 */;
import size from "module_2" /* 2 */;

const UserProfileSections = Constants.UserProfileSections;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2Route.tsx");

export function getAvailableContentTabs(isGuildProfile) {
  items = [UserProfileSections.MAIN];
  if (!isGuildProfile.isGuildProfile) {
    if (isGuildProfile.isWidgetEditingEnabled) {
      items.push(UserProfileSections.WIDGETS);
    }
    items.push(UserProfileSections.WISHLIST);
  }
  return items;
}
export function getUserProfileEditorNavModel(isGuildProfile) {
  isGuildProfile = isGuildProfile.isGuildProfile;
  let tmp = isGuildProfile;
  if (isGuildProfile) {
    tmp = !isGuildProfile.canUseGuildStyles;
  }
  items = [];
  if (!tmp) {
    items.push("styles", "content");
  }
  const items1 = [];
  if (!isGuildProfile) {
    items1.push("preview");
    if (!isGuildProfile.canUsePremiumProfileCustomization) {
      items1.push("tryNitro");
    }
  }
  return { sections: items, actions: items1, isVisible: items.length > 0 || items1.length > 0 };
}
export function getProfileSectionForRoute(route) {
  if ("content" === route.section) {
    let MAIN = route.tab;
  } else {
    MAIN = UserProfileSections.MAIN;
  }
  return MAIN;
}