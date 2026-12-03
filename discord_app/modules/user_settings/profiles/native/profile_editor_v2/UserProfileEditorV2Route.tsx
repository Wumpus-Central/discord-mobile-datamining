// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2Route.tsx
import Constants from "../../../../user_profile/Constants.tsx";
import size from "../../../../../../_runtime/metro/00002__.js";

const UserProfileSections = Constants.UserProfileSections;
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2Route.tsx",
);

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
