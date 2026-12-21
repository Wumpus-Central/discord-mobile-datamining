// discord_app/design/components/mana-assets/native/generated/AppMagnifierSpotIllustration.native.tsx
import assetHelpers from "../assetHelpers.native.tsx";
import _modDef20842 from "../../../../../../discord_assets/assets/mana/asset-library/generated/AppMagnifierSpotIllustration-1x.png.js";
import _modDef20843 from "../../../../../../discord_assets/assets/mana/asset-library/generated/AppMagnifierSpotIllustration-2x.png.js";
import _modDef20844 from "../../../../../../discord_assets/assets/mana/asset-library/generated/AppMagnifierSpotIllustration-3x.png.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
class AppMagnifierSpotIllustration {
  constructor(arg0) {
    width = global.width;
    height = global.height;
    num = global.scale;
    ({ accessible, accessibilityLabel, resizeMode } = global);
    if (num === undefined) {
      num = 1;
    }
    c2 = num;
    items = [, ,];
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
let obj = { 1: null, 2: { uri: _modDef20842 }, 3: null };
let obj2 = { uri: _modDef20842 };
obj[2] = { uri: _modDef20843 };
const obj3 = { uri: _modDef20843 };
obj[3] = { uri: _modDef20844 };
AppMagnifierSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
let size = fn(2);
const result = size.fileFinishedImporting(
  "design/components/mana-assets/native/generated/AppMagnifierSpotIllustration.native.tsx",
);

export { AppMagnifierSpotIllustration };
