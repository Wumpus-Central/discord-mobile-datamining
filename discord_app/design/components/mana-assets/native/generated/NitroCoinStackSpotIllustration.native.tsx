// === Module 9743: NitroCoinStackSpotIllustration ===

// Module 9743 (NitroCoinStackSpotIllustration)
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef9744 from "module_9744" /* 9744 */;
import _modDef9745 from "module_9745" /* 9745 */;
import _modDef9746 from "module_9746" /* 9746 */;
import noop from "module_19" /* 19 */;

require = fn;
class NitroCoinStackSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef9744 }, 3: null };
let obj2 = { uri: _modDef9744 };
obj[2] = { uri: _modDef9745 };
const obj3 = { uri: _modDef9745 };
obj[3] = { uri: _modDef9746 };
NitroCoinStackSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/NitroCoinStackSpotIllustration.native.tsx");

export { NitroCoinStackSpotIllustration };