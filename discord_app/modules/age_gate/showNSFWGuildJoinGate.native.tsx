// === Module 7669: showNSFWGuildJoinGate ===

// Module 7669 (showNSFWGuildJoinGate)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(7670, dependencyMap.paths), { guildId: id });
}