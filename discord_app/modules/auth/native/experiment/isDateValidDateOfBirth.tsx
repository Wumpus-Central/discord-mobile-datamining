// === Module 18262: isDateValidDateOfBirth ===

// Module 18262 (isDateValidDateOfBirth)
import _modDef2175 from "module_2175" /* 2175 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    tmp = _modDef2175().diff(arg0, "days") >= 1;
    const obj = _modDef2175();
  }
  return tmp;
};