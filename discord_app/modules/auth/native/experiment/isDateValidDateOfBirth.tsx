// === Module 18370: isDateValidDateOfBirth ===

// Module 18370 (isDateValidDateOfBirth)
import _modDef2176 from "module_2176" /* 2176 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    tmp = _modDef2176().diff(arg0, "days") >= 1;
    const obj = _modDef2176();
  }
  return tmp;
};