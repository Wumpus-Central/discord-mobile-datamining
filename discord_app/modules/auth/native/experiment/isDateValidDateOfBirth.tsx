// === Module 18120: isDateValidDateOfBirth ===

// Module 18120 (isDateValidDateOfBirth)
import _modDef2174 from "module_2174" /* 2174 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    tmp = _modDef2174().diff(arg0, "days") >= 1;
    const obj = _modDef2174();
  }
  return tmp;
};