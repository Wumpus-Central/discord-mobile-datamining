// === Module 1297: ? ===

// Module 1297
import _mod1298 from "module_1298" /* 1298 */;
import _mod1300 from "module_1300" /* 1300 */;
import _mod1334 from "module_1334" /* 1334 */;
import _mod1335 from "module_1335" /* 1335 */;
import _mod1336 from "module_1336" /* 1336 */;

let closure_2 = _mod1298 || _mod1335 || _mod1336;

export default function getSideChannel() {
  let obj = {
    assert(arg0) {
      if (!obj.has(arg0)) {
        const tmp32 = new _mod1300("Side channel does not contain " + _mod1334(arg0));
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