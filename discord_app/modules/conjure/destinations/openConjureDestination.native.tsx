// === Module 10902: openConjureDestination ===

// Module 10902 (openConjureDestination)
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5877 */;
import openConjureDestinationShared from "openConjureDestinationShared" /* 10903 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const UserProfileSections = fn(8860).UserProfileSections;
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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(10907, dependencyMap.paths), "ConjurePublishNotesSheet", editorProps);
}