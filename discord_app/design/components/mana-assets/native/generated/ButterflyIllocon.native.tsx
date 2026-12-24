// === Module 19728: ButterflyIllocon ===

// Module 19728 (ButterflyIllocon)
import FastImageDefault from "FastImage" /* 6121 */;
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef19729 from "module_19729" /* 19729 */;
import _modDef19730 from "module_19730" /* 19730 */;
import _modDef19731 from "module_19731" /* 19731 */;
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
let obj = { 1: null, 2: { uri: _modDef19729 }, 3: null };
const obj2 = { uri: _modDef19729 };
obj[2] = { uri: _modDef19730 };
const obj3 = { uri: _modDef19730 };
obj[3] = { uri: _modDef19731 };
ButterflyIllocon.asset = { kind: "illocon", width: 64, height: 64 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ButterflyIllocon.native.tsx");

export { ButterflyIllocon };