// === Module 10831: icons/Share ===

// Module 10831 (icons/Share)
import _modDef10832 from "module_10832" /* 10832 */;
import _modDef10833 from "module_10833" /* 10833 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import size from "module_2" /* 2 */;

if (PlatformUtils.isIOS()) {
  let importDefaultResult = _modDef10832;
} else {
  importDefaultResult = _modDef10833;
}
const result = size.fileFinishedImporting("modules/icons/native/Share.tsx");

export default importDefaultResult;