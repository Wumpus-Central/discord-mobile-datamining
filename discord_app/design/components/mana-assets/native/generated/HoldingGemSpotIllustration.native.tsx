// === Module 15624: HoldingGemSpotIllustration ===

// Module 15624 (HoldingGemSpotIllustration)
import assetHelpers from "assetHelpers" /* 7120 */;
import _modDef15625 from "module_15625" /* 15625 */;
import _modDef15626 from "module_15626" /* 15626 */;
import _modDef15627 from "module_15627" /* 15627 */;
import noop from "module_19" /* 19 */;

require = fn;
class HoldingGemSpotIllustration {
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
      const size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 192 };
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
let obj = { 1: null, 2: { uri: _modDef15625 }, 3: null };
let obj2 = { uri: _modDef15625 };
obj[2] = { uri: _modDef15626 };
const obj3 = { uri: _modDef15626 };
obj[3] = { uri: _modDef15627 };
HoldingGemSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/HoldingGemSpotIllustration.native.tsx");

export { HoldingGemSpotIllustration };