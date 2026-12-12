// === Module 18939: NativeICYMIUtils ===

// Module 18939 (NativeICYMIUtils)
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import ICYMIInfoModalTypes from "ICYMIInfoModalTypes" /* 18941 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/native/NativeICYMIUtils.tsx");

export function pushICYMIInfoModal(arg0) {
  ({ extendedOnboarding, skipIntro } = arg0);
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequireImpl(18940, dependencyMap.paths), { extendedOnboarding, skipIntro }, ICYMIInfoModalTypes.ICYMI_INFO_MODAL_KEY, { presentation: "fullScreenModal" });
}