// === Module 21275: StarKeySpotIllustration ===

// Module 21275 (StarKeySpotIllustration)
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef21276 from "module_21276" /* 21276 */;
import _modDef21277 from "module_21277" /* 21277 */;
import _modDef21278 from "module_21278" /* 21278 */;
import noop from "module_19" /* 19 */;

require = fn;
class StarKeySpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef21276 }, 3: null };
let obj2 = { uri: _modDef21276 };
obj[2] = { uri: _modDef21277 };
const obj3 = { uri: _modDef21277 };
obj[3] = { uri: _modDef21278 };
StarKeySpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/StarKeySpotIllustration.native.tsx");

export { StarKeySpotIllustration };