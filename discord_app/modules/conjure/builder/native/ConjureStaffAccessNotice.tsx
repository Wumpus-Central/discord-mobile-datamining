// === Module 19441: ConjureStaffAccessNotice ===

// Module 19441 (ConjureStaffAccessNotice)
import router_utils from "router_utils" /* 1098 */;
import _modDef4356 from "module_4356" /* 4356 */;
import LinkingDefault from "Linking" /* 5858 */;
import noop from "module_19" /* 19 */;

require = fn;
const Routes = fn(1071).Routes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureStaffAccessNotice.tsx");

export default function ConjureStaffAccessNotice() {
  conjureStaffAccessTarget = conjureStaffAccessTarget(19442).useConjureStaffAccessTarget();
  [][0] = conjureStaffAccessTarget;
  let tmp5 = null;
  if (null != conjureStaffAccessTarget) {
    let obj2 = { type: "info", role: "none", message: null };
    const intl = tmp(1112).intl;
    const obj3 = { channel: tmp(19442).CONJURE_STAFF_ACCESS_CHANNEL_NAME, onNavigate: tmp4 };
    obj2.message = intl.format(_modDef4356["6anmu1"], obj3);
    tmp5 = jsx(tmp(8000).InlineNotice, { type: "info", role: "none", message: null });
  }
  return tmp5;
};