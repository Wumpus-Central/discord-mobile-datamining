// === Module 20636: DisguiseSpotIllustration ===

// Module 20636 (DisguiseSpotIllustration)
import assetHelpers from "assetHelpers" /* 7120 */;
import _modDef20637 from "module_20637" /* 20637 */;
import _modDef20638 from "module_20638" /* 20638 */;
import _modDef20639 from "module_20639" /* 20639 */;
import noop from "module_19" /* 19 */;

require = fn;
class DisguiseSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef20637 }, 3: null };
let obj2 = { uri: _modDef20637 };
obj[2] = { uri: _modDef20638 };
const obj3 = { uri: _modDef20638 };
obj[3] = { uri: _modDef20639 };
DisguiseSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/DisguiseSpotIllustration.native.tsx");

export { DisguiseSpotIllustration };