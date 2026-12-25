// === Module 21245: PerksTicketSpotIllustration ===

// Module 21245 (PerksTicketSpotIllustration)
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef21246 from "module_21246" /* 21246 */;
import _modDef21247 from "module_21247" /* 21247 */;
import _modDef21248 from "module_21248" /* 21248 */;
import noop from "module_19" /* 19 */;

require = fn;
class PerksTicketSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef21246 }, 3: null };
let obj2 = { uri: _modDef21246 };
obj[2] = { uri: _modDef21247 };
const obj3 = { uri: _modDef21247 };
obj[3] = { uri: _modDef21248 };
PerksTicketSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PerksTicketSpotIllustration.native.tsx");

export { PerksTicketSpotIllustration };