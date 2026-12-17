// === Module 8187: AgeVerificationRateLimitNotice ===

// Module 8187 (AgeVerificationRateLimitNotice)
import util from "util" /* 1114 */;
import _modDef3676 from "module_3676" /* 3676 */;
import InlineNotice from "InlineNotice" /* 8183 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  if (obj.useIsAgeVerificationRateLimited()) {
    const obj2 = { type: "warning", message: null, role: "status" };
    const intl = util.intl;
    obj2.message = intl.string(_modDef3676.ltj4So);
    tmp3 = jsx(InlineNotice.InlineNotice, { type: "warning", message: null, role: "status" });
  }
  return tmp3;
};