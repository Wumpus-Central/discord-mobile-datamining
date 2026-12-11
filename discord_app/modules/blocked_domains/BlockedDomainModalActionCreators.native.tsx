// === Module 15128: BlockedDomainModalActionCreators ===

// Module 15128 (BlockedDomainModalActionCreators)
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/blocked_domains/BlockedDomainModalActionCreators.native.tsx");

export default {
  show(url) {
    ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(15129, dependencyMap.paths), "blocked-domain", { url });
  }
};