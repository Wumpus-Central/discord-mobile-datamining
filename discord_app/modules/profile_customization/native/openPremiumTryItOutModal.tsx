// === Module 17102: openPremiumTryItOutModal ===

// Module 17102 (openPremiumTryItOutModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 9096 */;
import UserStore from "UserStore" /* 1392 */;

require = fn;
const constants = fn(8981).TrackUserProfileEditActions;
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
  ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(17103, dependencyMap.paths), { initialTarget: avatar }, undefined, { presentation: "fullScreenModal", fullScreenGestureEnabled: true });
  const obj4 = { initialTarget: avatar };
}