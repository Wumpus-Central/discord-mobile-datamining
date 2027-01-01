// === Module 15959: LanternSpotIllustration ===

// Module 15959 (LanternSpotIllustration)
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef15960 from "module_15960" /* 15960 */;
import _modDef15961 from "module_15961" /* 15961 */;
import _modDef15962 from "module_15962" /* 15962 */;
import noop from "module_19" /* 19 */;

require = fn;
class LanternSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef15960 }, 3: null };
let obj2 = { uri: _modDef15960 };
obj[2] = { uri: _modDef15961 };
const obj3 = { uri: _modDef15961 };
obj[3] = { uri: _modDef15962 };
LanternSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/LanternSpotIllustration.native.tsx");

export { LanternSpotIllustration };