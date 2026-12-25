// === Module 19028: MiniaturesSpotIllustration ===

// Module 19028 (MiniaturesSpotIllustration)
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef19029 from "module_19029" /* 19029 */;
import _modDef19030 from "module_19030" /* 19030 */;
import _modDef19031 from "module_19031" /* 19031 */;
import noop from "module_19" /* 19 */;

require = fn;
class MiniaturesSpotIllustration {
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
      const size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 162 };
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
let obj = { 1: null, 2: { uri: _modDef19029 }, 3: null };
let obj2 = { uri: _modDef19029 };
obj[2] = { uri: _modDef19030 };
const obj3 = { uri: _modDef19030 };
obj[3] = { uri: _modDef19031 };
MiniaturesSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/MiniaturesSpotIllustration.native.tsx");

export { MiniaturesSpotIllustration };