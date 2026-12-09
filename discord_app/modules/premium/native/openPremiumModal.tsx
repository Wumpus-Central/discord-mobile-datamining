// === Module 10201: openPremiumModal ===

// Module 10201 (openPremiumModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  return ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(10202, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};