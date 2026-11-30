// === Module 17709: isDateValidDateOfBirth ===

// Module 17709 (isDateValidDateOfBirth)
import _modDef2170 from "module_2170" /* 2170 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    tmp = _modDef2170().diff(arg0, "days") >= 1;
    const obj = _modDef2170();
  }
  return tmp;
};