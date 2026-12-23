// === Module 18785: ActivitiesTogetherSpotIllustration ===

// Module 18785 (ActivitiesTogetherSpotIllustration)
import assetHelpers from "assetHelpers" /* 7120 */;
import _modDef18786 from "module_18786" /* 18786 */;
import _modDef18787 from "module_18787" /* 18787 */;
import _modDef18788 from "module_18788" /* 18788 */;
import noop from "module_19" /* 19 */;

require = fn;
class ActivitiesTogetherSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef18786 }, 3: null };
let obj2 = { uri: _modDef18786 };
obj[2] = { uri: _modDef18787 };
const obj3 = { uri: _modDef18787 };
obj[3] = { uri: _modDef18788 };
ActivitiesTogetherSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ActivitiesTogetherSpotIllustration.native.tsx");

export { ActivitiesTogetherSpotIllustration };