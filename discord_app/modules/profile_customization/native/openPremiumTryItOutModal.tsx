// === Module 16505: openPremiumTryItOutModal ===

// Module 16505 (openPremiumTryItOutModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 8837 */;
import UserStore from "UserStore" /* 1389 */;

require = fn;
const constants = fn(8722).TrackUserProfileEditActions;
const size = fn(2);
let result = size.fileFinishedImporting("modules/profile_customization/native/openPremiumTryItOutModal.tsx");

export function openPremiumTryItOutModal(avatar) {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  const result = UserProfileAnalyticsUtils.trackUserProfileEditAction({ userId: id, action: constants.ENTER_TRY_OUT_PREMIUM_PREVIEW });
  const obj2 = { userId: id, action: constants.ENTER_TRY_OUT_PREMIUM_PREVIEW };
  ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(16506, dependencyMap.paths), { initialTarget: avatar }, undefined, { presentation: "fullScreenModal", fullScreenGestureEnabled: true });
  const obj4 = { initialTarget: avatar };
}