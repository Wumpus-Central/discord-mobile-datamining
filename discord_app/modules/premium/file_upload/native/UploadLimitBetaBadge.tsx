// === Module 10244: UploadLimitBetaBadge ===

// Module 10244 (UploadLimitBetaBadge)
import nativeDefault from "native" /* 575 */;
import Badge from "Badge" /* 6872 */;
import noop from "module_19" /* 19 */;

require = fn;
class UploadLimitBetaBadge {
  constructor() {
    return jsx(closure_0(closure_1[5]).Badge, { type: "beta", variant: "expressive" });
  }
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5242);
const obj2 = { withBadge: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", flexShrink: 1, gap: nativeDefault.space.PX_10 } };
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/file_upload/native/UploadLimitBetaBadge.tsx");

export { UploadLimitBetaBadge };
export function WithUploadLimitBetaBadge(children) {
  children = children.children;
  let tmp2 = children;
  if (children.showBadge) {
    const obj = { style: tmp.withBadge, children: null };
    items = [children, React3(UploadLimitBetaBadge, {})];
    obj.children = items;
    tmp2 = React4(View, obj);
  }
  return tmp2;
}