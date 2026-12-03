// === Module 10030: openPremiumModal ===

// Module 10030 (openPremiumModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2122 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5717 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  return ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(10031, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};