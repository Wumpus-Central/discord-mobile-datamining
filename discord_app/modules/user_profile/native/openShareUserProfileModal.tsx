// === Module 16234: openShareUserProfileModal ===

// Module 16234 (openShareUserProfileModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import showSearchableDestinationListModalDefault from "showSearchableDestinationListModal" /* 9215 */;
import size from "module_2" /* 2 */;

let c3 = "share-user-profile-modal";
const result = size.fileFinishedImporting("modules/user_profile/native/openShareUserProfileModal.tsx");

export const SHARE_USER_PROFILE_MODAL_KEY = "share-user-profile-modal";
export function openShareUserProfileModal(arg0) {
  ({ userId, initialSelectedDestinations } = arg0);
  showSearchableDestinationListModalDefault(asyncRequireImpl(16235, dependencyMap.paths), { userId, initialSelectedDestinations }, c3);
}
export function closeShareUserProfileModal() {
  ModalActionCreatorsDefault.popWithKey(c3);
}