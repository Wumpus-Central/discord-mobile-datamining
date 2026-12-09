// === Module 10701: icons/Share ===

// Module 10701 (icons/Share)
import _modDef10702 from "module_10702" /* 10702 */;
import _modDef10703 from "module_10703" /* 10703 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

if (PlatformUtils.isIOS()) {
  let importDefaultResult = _modDef10702;
} else {
  importDefaultResult = _modDef10703;
}
const result = size.fileFinishedImporting("modules/icons/native/Share.tsx");

export default importDefaultResult;