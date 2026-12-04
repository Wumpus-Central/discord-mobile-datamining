// === Module 14930: BlockedDomainModalActionCreators ===

// Module 14930 (BlockedDomainModalActionCreators)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/blocked_domains/BlockedDomainModalActionCreators.native.tsx");

export default {
  show(url) {
    ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14931, dependencyMap.paths), "blocked-domain", { url });
  }
};