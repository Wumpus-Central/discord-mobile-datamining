// === Module 18766: NativeICYMIUtils ===

// Module 18766 (NativeICYMIUtils)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import ICYMIInfoModalTypes from "ICYMIInfoModalTypes" /* 18768 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/native/NativeICYMIUtils.tsx");

export function pushICYMIInfoModal(arg0) {
  ({ extendedOnboarding, skipIntro } = arg0);
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequireImpl(18767, dependencyMap.paths), { extendedOnboarding, skipIntro }, ICYMIInfoModalTypes.ICYMI_INFO_MODAL_KEY, { presentation: "fullScreenModal" });
}