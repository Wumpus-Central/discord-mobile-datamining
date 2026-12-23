// === Module 11024: openConjureDestination ===

// Module 11024 (openConjureDestination)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5975 */;
import openConjureDestinationShared from "openConjureDestinationShared" /* 11025 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const UserProfileSections = fn(8977).UserProfileSections;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/destinations/openConjureDestination.native.tsx");

export function canOpenConjureOverlay() {
  return false;
}
export function canPinConjureAppToRail() {
  return false;
}
export function openOwnProfileWidgets() {
  const obj = { userId: AuthenticationStore.getId(), initialSection: UserProfileSections.WIDGETS };
  showUserProfileActionSheetDefault(obj);
}
export function openConjureDestination(destination, transitionToGuildFirst) {
  if (!obj.openSharedConjureDestination(destination, transitionToGuildFirst)) {
    if ("profile_widget" === destination.type) {
      const guildId = destination.guildId;
      const obj2 = { userId: AuthenticationStore.getId(), initialSection: UserProfileSections.WIDGETS };
      showUserProfileActionSheetDefault(obj2);
    }
  }
  obj = openConjureDestinationShared;
}
export function openConjurePatchNotesEditor(editorProps) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(11036, dependencyMap.paths), "ConjurePublishNotesSheet", editorProps);
}
export function openConjureAppSettings(projectId, guildId) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(11056, dependencyMap.paths), "ConjureSettingsSheet", { projectId, guildId, initialTab: "app", isPreview: true });
}