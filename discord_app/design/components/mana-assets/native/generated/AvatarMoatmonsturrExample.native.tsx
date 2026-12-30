// === Module 21325: AvatarMoatmonsturrExample ===

// Module 21325 (AvatarMoatmonsturrExample)
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef21326 from "module_21326" /* 21326 */;
import _modDef21327 from "module_21327" /* 21327 */;
import _modDef21328 from "module_21328" /* 21328 */;
import noop from "module_19" /* 19 */;

require = fn;
class AvatarMoatmonsturrExample {
  constructor(arg0) {
    width = global.width;
    height = global.height;
    num = global.scale;
    ({ accessible, accessibilityLabel, resizeMode } = global);
    if (num === undefined) {
      num = 1;
    }
    c2 = num;
    items = [, , ];
    items[0] = width;
    items[1] = height;
    items[2] = num;
    memo = closure_3.useMemo(() => {
      const size = { width, height, scale: num, intrinsicWidth: 100, intrinsicHeight: 100 };
      return assetHelpers.getAssetSizeStyle(size);
    }, items);
    obj = { fadeDuration: 0, source: null, style: null, accessible: null, accessibilityLabel: null, resizeMode: null };
    tmp2 = height(c2[6]);
    obj2 = width(c2[5]);
    obj.source = obj2.getAssetSource(closure_5);
    obj.style = memo;
    obj.accessible = accessible;
    obj.accessibilityLabel = accessibilityLabel;
    obj3 = width(c2[5]);
    obj.resizeMode = obj3.getAssetResizeMode(resizeMode);
    return jsx(tmp2, obj);
  }
}
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef21326 }, 3: null };
let obj2 = { uri: _modDef21326 };
obj[2] = { uri: _modDef21327 };
const obj3 = { uri: _modDef21327 };
obj[3] = { uri: _modDef21328 };
AvatarMoatmonsturrExample.asset = { kind: "illustration", width: 100, height: 100 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarMoatmonsturrExample.native.tsx");

export { AvatarMoatmonsturrExample };