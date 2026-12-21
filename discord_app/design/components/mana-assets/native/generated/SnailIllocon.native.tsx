// === Module 19575: SnailIllocon ===

// Module 19575 (SnailIllocon)
import FastImageDefault from "FastImage" /* 6023 */;
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef19576 from "module_19576" /* 19576 */;
import _modDef19577 from "module_19577" /* 19577 */;
import _modDef19578 from "module_19578" /* 19578 */;
import noop from "module_19" /* 19 */;

require = fn;
class SnailIllocon {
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
let obj = { 1: null, 2: { uri: _modDef19576 }, 3: null };
const obj2 = { uri: _modDef19576 };
obj[2] = { uri: _modDef19577 };
const obj3 = { uri: _modDef19577 };
obj[3] = { uri: _modDef19578 };
SnailIllocon.asset = { kind: "illocon", width: 64, height: 64 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SnailIllocon.native.tsx");

export { SnailIllocon };