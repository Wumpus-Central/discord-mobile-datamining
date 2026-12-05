// === Module 10642: icons/Share ===

// Module 10642 (icons/Share)
import _modDef10643 from "module_10643" /* 10643 */;
import _modDef10644 from "module_10644" /* 10644 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

if (PlatformUtils.isIOS()) {
  let importDefaultResult = _modDef10643;
} else {
  importDefaultResult = _modDef10644;
}
const result = size.fileFinishedImporting("modules/icons/native/Share.tsx");

export default importDefaultResult;