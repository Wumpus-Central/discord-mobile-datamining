// discord_app/modules/conjure/destinations/openConjureDestination.native.tsx
import asyncRequireImpl from "../../../../_runtime/02128_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import showUserProfileActionSheetDefault from "../../user_profile/native/showUserProfileActionSheet.tsx";
import openConjureDestinationShared from "openConjureDestinationShared.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

require = fn;
const UserProfileSections = fn(8981).UserProfileSections;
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
  ActionSheetActionCreatorsDefault.openLazy(
    asyncRequireImpl(11041, dependencyMap.paths),
    "ConjurePublishNotesSheet",
    editorProps,
  );
}
export function openConjureAppSettings(projectId, guildId) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(11061, dependencyMap.paths), "ConjureSettingsSheet", {
    projectId,
    guildId,
    initialTab: "app",
    isPreview: true,
  });
}
