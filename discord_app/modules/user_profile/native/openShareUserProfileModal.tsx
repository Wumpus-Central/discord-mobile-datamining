// discord_app/modules/user_profile/native/openShareUserProfileModal.tsx
import asyncRequireImpl from "../../../../_runtime/02124_asyncRequireImpl.js";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import showSearchableDestinationListModalDefault from "../../share/native/showSearchableDestinationListModal.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let c3 = "share-user-profile-modal";
const result = size.fileFinishedImporting("modules/user_profile/native/openShareUserProfileModal.tsx");

export const SHARE_USER_PROFILE_MODAL_KEY = "share-user-profile-modal";
export function openShareUserProfileModal(arg0) {
  ({ userId, initialSelectedDestinations } = arg0);
  showSearchableDestinationListModalDefault(
    asyncRequireImpl(15670, dependencyMap.paths),
    { userId, initialSelectedDestinations },
    c3,
  );
}
export function closeShareUserProfileModal() {
  ModalActionCreatorsDefault.popWithKey(c3);
}
