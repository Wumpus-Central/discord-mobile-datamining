// === Module 15074: showShareAccountSwitcher ===

// Module 15074 (showShareAccountSwitcher)
import asyncRequireImpl from "asyncRequireImpl" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15016 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(15075, dependencyMap.paths), closure_3, { appEntryKey: str });
}