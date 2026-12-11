// === Module 16543: UserProfileEditorV2Route ===

// Module 16543 (UserProfileEditorV2Route)
import Constants from "Constants" /* 8774 */;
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
export function getProfileSectionForRoute(route) {
  if ("content" === route.section) {
    let MAIN = route.tab;
  } else {
    MAIN = UserProfileSections.MAIN;
  }
  return MAIN;
}