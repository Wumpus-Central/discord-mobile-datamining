// === Module 15793: CoerceOptionsToObject ===

// Module 15793 (CoerceOptionsToObject)
import ToNumber from "ToNumber" /* 15794 */;

require = arg1;
const dependencyMap = arg6;

export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToNumber.ToObject(arg0);
  }
}