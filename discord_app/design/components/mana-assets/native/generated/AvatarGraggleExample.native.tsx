// === Module 21295: AvatarGraggleExample ===

// Module 21295 (AvatarGraggleExample)
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef21296 from "module_21296" /* 21296 */;
import _modDef21297 from "module_21297" /* 21297 */;
import _modDef21298 from "module_21298" /* 21298 */;
import noop from "module_19" /* 19 */;

require = fn;
class AvatarGraggleExample {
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
let obj = { 1: null, 2: { uri: _modDef21296 }, 3: null };
let obj2 = { uri: _modDef21296 };
obj[2] = { uri: _modDef21297 };
const obj3 = { uri: _modDef21297 };
obj[3] = { uri: _modDef21298 };
AvatarGraggleExample.asset = { kind: "illustration", width: 100, height: 100 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarGraggleExample.native.tsx");

export { AvatarGraggleExample };