// === Module 10329: openPremiumModal ===

// Module 10329 (openPremiumModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  return ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(10330, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};