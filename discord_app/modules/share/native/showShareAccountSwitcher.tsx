// discord_app/modules/share/native/showShareAccountSwitcher.tsx
import asyncRequireImpl from "../../../../_runtime/02124_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import ShareScreenConstants from "ShareScreenConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(15215, dependencyMap.paths), closure_3, {
    appEntryKey: str,
  });
}
