// === Module 17931: isDateValidDateOfBirth ===

// Module 17931 (isDateValidDateOfBirth)
import _modDef2172 from "module_2172" /* 2172 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    tmp = _modDef2172().diff(arg0, "days") >= 1;
    const obj = _modDef2172();
  }
  return tmp;
};