// === Module 17481: BountiesPosterSpotIllustration ===

// Module 17481 (BountiesPosterSpotIllustration)
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef17482 from "module_17482" /* 17482 */;
import _modDef17483 from "module_17483" /* 17483 */;
import _modDef17484 from "module_17484" /* 17484 */;
import noop from "module_19" /* 19 */;

require = fn;
class BountiesPosterSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef17482 }, 3: null };
let obj2 = { uri: _modDef17482 };
obj[2] = { uri: _modDef17483 };
const obj3 = { uri: _modDef17483 };
obj[3] = { uri: _modDef17484 };
BountiesPosterSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BountiesPosterSpotIllustration.native.tsx");

export { BountiesPosterSpotIllustration };