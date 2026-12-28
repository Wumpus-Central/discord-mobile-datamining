// === Module 14188: LeafIllocon ===

// Module 14188 (LeafIllocon)
import FastImageDefault from "FastImage" /* 6121 */;
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef14189 from "module_14189" /* 14189 */;
import _modDef14190 from "module_14190" /* 14190 */;
import _modDef14191 from "module_14191" /* 14191 */;
import noop from "module_19" /* 19 */;

require = fn;
class LeafIllocon {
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
let obj = { 1: null, 2: { uri: _modDef14189 }, 3: null };
const obj2 = { uri: _modDef14189 };
obj[2] = { uri: _modDef14190 };
const obj3 = { uri: _modDef14190 };
obj[3] = { uri: _modDef14191 };
LeafIllocon.asset = { kind: "illocon", width: 64, height: 64 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/LeafIllocon.native.tsx");

export { LeafIllocon };