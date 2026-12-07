// === Module 15258: showShareAccountSwitcher ===

// Module 15258 (showShareAccountSwitcher)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15200 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(15259, dependencyMap.paths), closure_3, { appEntryKey: str });
}