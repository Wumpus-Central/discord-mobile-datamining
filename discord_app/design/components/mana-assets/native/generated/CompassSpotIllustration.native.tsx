// === Module 20170: CompassSpotIllustration ===

// Module 20170 (CompassSpotIllustration)
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef20171 from "module_20171" /* 20171 */;
import _modDef20172 from "module_20172" /* 20172 */;
import _modDef20173 from "module_20173" /* 20173 */;
import noop from "module_19" /* 19 */;

require = fn;
class CompassSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef20171 }, 3: null };
let obj2 = { uri: _modDef20171 };
obj[2] = { uri: _modDef20172 };
const obj3 = { uri: _modDef20172 };
obj[3] = { uri: _modDef20173 };
CompassSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CompassSpotIllustration.native.tsx");

export { CompassSpotIllustration };