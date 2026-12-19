// === Module 7027: EnvelopeOpenSpotIllustration ===

// Module 7027 (EnvelopeOpenSpotIllustration)
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef7028 from "module_7028" /* 7028 */;
import _modDef7029 from "module_7029" /* 7029 */;
import _modDef7030 from "module_7030" /* 7030 */;
import noop from "module_19" /* 19 */;

require = fn;
class EnvelopeOpenSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef7028 }, 3: null };
let obj2 = { uri: _modDef7028 };
obj[2] = { uri: _modDef7029 };
const obj3 = { uri: _modDef7029 };
obj[3] = { uri: _modDef7030 };
EnvelopeOpenSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/EnvelopeOpenSpotIllustration.native.tsx");

export { EnvelopeOpenSpotIllustration };