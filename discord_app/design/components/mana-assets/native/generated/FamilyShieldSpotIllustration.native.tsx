// === Module 13314: FamilyShieldSpotIllustration ===

// Module 13314 (FamilyShieldSpotIllustration)
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef13315 from "module_13315" /* 13315 */;
import _modDef13316 from "module_13316" /* 13316 */;
import _modDef13317 from "module_13317" /* 13317 */;
import noop from "module_19" /* 19 */;

require = fn;
class FamilyShieldSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef13315 }, 3: null };
let obj2 = { uri: _modDef13315 };
obj[2] = { uri: _modDef13316 };
const obj3 = { uri: _modDef13316 };
obj[3] = { uri: _modDef13317 };
FamilyShieldSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FamilyShieldSpotIllustration.native.tsx");

export { FamilyShieldSpotIllustration };