// === Module 15271: showShareAccountSwitcher ===

// Module 15271 (showShareAccountSwitcher)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15213 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(15272, dependencyMap.paths), closure_3, { appEntryKey: str });
}