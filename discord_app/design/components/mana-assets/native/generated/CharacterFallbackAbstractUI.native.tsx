// discord_app/design/components/mana-assets/native/generated/CharacterFallbackAbstractUI.native.tsx
import assetHelpers from "../assetHelpers.native.tsx";
import _modDef12519 from "../../../../../../discord_assets/assets/mana/asset-library/generated/CharacterFallbackAbstractUI-1x.png.js";
import _modDef12520 from "../../../../../../discord_assets/assets/mana/asset-library/generated/CharacterFallbackAbstractUI-2x.png.js";
import _modDef12521 from "../../../../../../discord_assets/assets/mana/asset-library/generated/CharacterFallbackAbstractUI-3x.png.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
class CharacterFallbackAbstractUI {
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
      const size = { width, height, scale: num, intrinsicWidth: 144, intrinsicHeight: 144 };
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
let obj = { 1: null, 2: { uri: _modDef12519 }, 3: null };
let obj2 = { uri: _modDef12519 };
obj[2] = { uri: _modDef12520 };
const obj3 = { uri: _modDef12520 };
obj[3] = { uri: _modDef12521 };
CharacterFallbackAbstractUI.asset = { kind: "illustration", width: 144, height: 144 };
let size = fn(2);
const result = size.fileFinishedImporting(
  "design/components/mana-assets/native/generated/CharacterFallbackAbstractUI.native.tsx",
);

export { CharacterFallbackAbstractUI };
