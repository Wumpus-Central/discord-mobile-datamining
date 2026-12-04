// === Module 10095: openPremiumModal ===

// Module 10095 (openPremiumModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  return ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(10096, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};