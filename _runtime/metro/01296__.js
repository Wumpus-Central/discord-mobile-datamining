// === Module 1296: ? ===

// Module 1296
import _mod1297 from "module_1297" /* 1297 */;
import _mod1299 from "module_1299" /* 1299 */;
import _mod1333 from "module_1333" /* 1333 */;
import _mod1334 from "module_1334" /* 1334 */;
import _mod1335 from "module_1335" /* 1335 */;

let closure_2 = _mod1297 || _mod1334 || _mod1335;

export default function getSideChannel() {
  let obj = {
    assert(arg0) {
      if (!obj.has(arg0)) {
        const tmp32 = new _mod1299("Side channel does not contain " + _mod1333(arg0));
        throw tmp32;
      }
    },
    delete(arg0) {
      let deleteResult = set;
      if (deleteResult) {
        deleteResult = set.delete(arg0);
      }
      return deleteResult;
    },
    get(arg0) {
      value = set;
      if (set) {
        value = set.get(arg0);
      }
      return value;
    },
    has(arg0) {
      let hasItem = set;
      if (hasItem) {
        hasItem = set.has(arg0);
      }
      return hasItem;
    },
    set(arg0, arg1) {
      obj = closure_0;
      if (!closure_0) {
        const tmp2 = closure_2();
        closure_0 = tmp2;
        obj = tmp2;
      }
      const result = obj.set(arg0, arg1);
    }
  };
  return obj;
};