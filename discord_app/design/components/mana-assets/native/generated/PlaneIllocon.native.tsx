// === Module 21524: PlaneIllocon ===

// Module 21524 (PlaneIllocon)
import FastImageDefault from "FastImage" /* 6122 */;
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef14116 from "module_14116" /* 14116 */;
import _modDef21525 from "module_21525" /* 21525 */;
import _modDef21526 from "module_21526" /* 21526 */;
import noop from "module_19" /* 19 */;

require = fn;
class PlaneIllocon {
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
let obj = { 1: null, 2: { uri: _modDef21525 }, 3: null };
const obj2 = { uri: _modDef21525 };
obj[2] = { uri: _modDef14116 };
const obj3 = { uri: _modDef14116 };
obj[3] = { uri: _modDef21526 };
PlaneIllocon.asset = { kind: "illocon", width: 64, height: 64 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PlaneIllocon.native.tsx");

export { PlaneIllocon };