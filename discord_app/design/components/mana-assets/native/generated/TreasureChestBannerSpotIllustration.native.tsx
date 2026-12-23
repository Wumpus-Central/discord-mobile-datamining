// === Module 14605: TreasureChestBannerSpotIllustration ===

// Module 14605 (TreasureChestBannerSpotIllustration)
import assetHelpers from "assetHelpers" /* 7120 */;
import _modDef14606 from "module_14606" /* 14606 */;
import _modDef14607 from "module_14607" /* 14607 */;
import _modDef14608 from "module_14608" /* 14608 */;
import noop from "module_19" /* 19 */;

require = fn;
class TreasureChestBannerSpotIllustration {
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
      const size = { width, height, scale: num, intrinsicWidth: 173, intrinsicHeight: 138 };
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
let obj = { 1: null, 2: { uri: _modDef14606 }, 3: null };
let obj2 = { uri: _modDef14606 };
obj[2] = { uri: _modDef14607 };
const obj3 = { uri: _modDef14607 };
obj[3] = { uri: _modDef14608 };
TreasureChestBannerSpotIllustration.asset = { kind: "illustration", width: 173, height: 138 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/TreasureChestBannerSpotIllustration.native.tsx");

export { TreasureChestBannerSpotIllustration };