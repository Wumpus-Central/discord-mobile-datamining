// === Module 14810: MicrophoneSpotIllustration ===

// Module 14810 (MicrophoneSpotIllustration)
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef14811 from "module_14811" /* 14811 */;
import _modDef14812 from "module_14812" /* 14812 */;
import _modDef14813 from "module_14813" /* 14813 */;
import noop from "module_19" /* 19 */;

require = fn;
class MicrophoneSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef14811 }, 3: null };
let obj2 = { uri: _modDef14811 };
obj[2] = { uri: _modDef14812 };
const obj3 = { uri: _modDef14812 };
obj[3] = { uri: _modDef14813 };
MicrophoneSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/MicrophoneSpotIllustration.native.tsx");

export { MicrophoneSpotIllustration };