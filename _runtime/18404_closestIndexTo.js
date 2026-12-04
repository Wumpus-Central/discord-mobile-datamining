// === Module 18404: closestIndexTo ===

// Module 18404 (closestIndexTo)
import _typeof_mod from "module_18376" /* 18376 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let _typeof = _typeof_mod;
if (!_typeof) {
  const obj = { default: _typeof };
  let tmp3 = obj;
} else {
  tmp3 = _typeof;
}
_typeof = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function closestIndexTo(arg0, arg1) {
  absolute.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  if (isNaN(Number(defaultResult1))) {
    return NaN;
  } else {
    const time = defaultResult1.getTime();
    if (null == arg1) {
      items = [];
    } else {
      items = arg1;
      if (typeof arg1.forEach !== "function") {
        const _Array = Array;
        const call = slice.call;
        typeof call === "unknown" ? slice() : call(arg1);
      }
    }
    const item = items.forEach((item, index) => {
      const defaultResult = _typeof.default(item);
      if (isNaN(Number(defaultResult))) {
        closure_0 = NaN;
        absolute = NaN;
      } else {
        const _Math = Math;
        absolute = Math.abs(closure_2 - defaultResult.getTime());
        let tmp5 = null == closure_0;
        if (!tmp5) {
          const _Number = Number;
          tmp5 = absolute < Number(absolute);
        }
        if (tmp5) {
          closure_0 = index;
        }
      }
    });
    return _typeof;
  }
};
export default exports.default;