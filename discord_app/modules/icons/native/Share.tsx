// === Module 10591: icons/Share ===

// Module 10591 (icons/Share)
import _modDef10592 from "module_10592" /* 10592 */;
import _modDef10593 from "module_10593" /* 10593 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

if (PlatformUtils.isIOS()) {
  let importDefaultResult = _modDef10592;
} else {
  importDefaultResult = _modDef10593;
}
const result = size.fileFinishedImporting("modules/icons/native/Share.tsx");

export default importDefaultResult;