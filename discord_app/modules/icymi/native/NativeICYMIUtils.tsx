// === Module 19404: NativeICYMIUtils ===

// Module 19404 (NativeICYMIUtils)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import ICYMIInfoModalTypes from "ICYMIInfoModalTypes" /* 19406 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/native/NativeICYMIUtils.tsx");

export function pushICYMIInfoModal(arg0) {
  ({ extendedOnboarding, skipIntro } = arg0);
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequireImpl(19405, dependencyMap.paths), { extendedOnboarding, skipIntro }, ICYMIInfoModalTypes.ICYMI_INFO_MODAL_KEY, { presentation: "fullScreenModal" });
}