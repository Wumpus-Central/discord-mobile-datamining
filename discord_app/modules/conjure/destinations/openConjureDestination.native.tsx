// === Module 11030: openConjureDestination ===

// Module 11030 (openConjureDestination)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5978 */;
import openConjureDestinationShared from "openConjureDestinationShared" /* 11031 */;
import pinConjureApp from "pinConjureApp" /* 11042 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore" /* 7994 */;

require = fn;
const UserProfileSections = fn(8979).UserProfileSections;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/destinations/openConjureDestination.native.tsx");

export function canOpenConjureOverlay() {
  return false;
}
export function canPinConjureAppToRail() {
  return true;
}
export function openOwnProfileWidgets() {
  const obj = { userId: AuthenticationStore.getId(), initialSection: UserProfileSections.WIDGETS };
  showUserProfileActionSheetDefault(obj);
}
export function openConjureDestination(destination, transitionToGuildFirst) {
  if (!obj.openSharedConjureDestination(destination, transitionToGuildFirst)) {
    if ("profile_widget" !== destination.type) {
      if ("rail_pin" === destination.type) {
        const tmpResult = pinConjureApp;
        if (isPinnedResult) {
          const result = tmpResult.openConjurePinnedAppNative(destination.projectId);
        } else {
          tmpResult.pinConjureApp(destination.projectId, destination.projectName);
        }
        isPinnedResult = ConjurePinnedAppsStore.isPinned(destination.projectId);
      }
    } else {
      const guildId = destination.guildId;
      const obj2 = { userId: AuthenticationStore.getId(), initialSection: UserProfileSections.WIDGETS };
      showUserProfileActionSheetDefault(obj2);
    }
  }
  obj = openConjureDestinationShared;
}
export function openConjurePatchNotesEditor(editorProps) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(11051, dependencyMap.paths), "ConjurePublishNotesSheet", editorProps);
}
export function openConjureAppSettings(projectId, guildId) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(11072, dependencyMap.paths), "ConjureSettingsSheet", { projectId, guildId, initialTab: "app", isPreview: true });
}