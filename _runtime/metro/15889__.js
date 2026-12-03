// === Module 15889: ? ===

// Module 15889
import _mod15890 from "module_15890" /* 15890 */;
import _mod15892 from "module_15892" /* 15892 */;
import text from "text" /* 15899 */;
import _mod15910 from "module_15910" /* 15910 */;
import _mod15920 from "module_15920" /* 15920 */;
import _mod15922 from "module_15922" /* 15922 */;
import _mod15924 from "module_15924" /* 15924 */;
import _mod15925 from "module_15925" /* 15925 */;

if (!_mod15890) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod15892(arg0);
    const tmp4 = text(arg1);
    if (!_mod15922) {
      if (_mod15910(tmp3, tmp4)) {
        const tmpResult = _mod15924;
        return tmpResult(!_mod15920(_mod15925.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {
      }
    }
  };
}

export const f = getOwnPropertyDescriptor;