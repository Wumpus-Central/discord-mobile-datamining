// === Module 19773: ButterflyIllocon ===

// Module 19773 (ButterflyIllocon)
import FastImageDefault from "FastImage" /* 6122 */;
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef19774 from "module_19774" /* 19774 */;
import _modDef19775 from "module_19775" /* 19775 */;
import _modDef19776 from "module_19776" /* 19776 */;
import noop from "module_19" /* 19 */;

require = fn;
class ButterflyIllocon {
  constructor(arg0) {
    num = global.size;
    ({ accessible, accessibilityLabel, resizeMode } = global);
    if (num === undefined) {
      num = 64;
    }
    c0 = num;
    items = [];
    items[0] = num;
    memo = closure_3.useMemo(() => {
      const size = { width: num, height: num, intrinsicWidth: 64, intrinsicHeight: 64 };
      return assetHelpers.getAssetSizeStyle(size);
    }, items);
    obj = { fadeDuration: 0, source: null, style: null, accessible: null, accessibilityLabel: null, resizeMode: null };
    tmp2 = closure_1(closure_2[6]);
    obj2 = c0(closure_2[5]);
    obj.source = obj2.getAssetSource(closure_5);
    obj.style = memo;
    obj.accessible = accessible;
    obj.accessibilityLabel = accessibilityLabel;
    obj.resizeMode = resizeMode;
    return jsx(tmp2, obj);
  }
}
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19774 }, 3: null };
const obj2 = { uri: _modDef19774 };
obj[2] = { uri: _modDef19775 };
const obj3 = { uri: _modDef19775 };
obj[3] = { uri: _modDef19776 };
ButterflyIllocon.asset = { kind: "illocon", width: 64, height: 64 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ButterflyIllocon.native.tsx");

export { ButterflyIllocon };