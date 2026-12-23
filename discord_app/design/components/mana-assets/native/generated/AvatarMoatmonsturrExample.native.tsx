// discord_app/design/components/mana-assets/native/generated/AvatarMoatmonsturrExample.native.tsx
import assetHelpers from "../assetHelpers.native.tsx";
import _modDef21256 from "../../../../../../discord_assets/assets/mana/asset-library/generated/AvatarMoatmonsturrExample-1x.png.js";
import _modDef21257 from "../../../../../../discord_assets/assets/mana/asset-library/generated/AvatarMoatmonsturrExample-2x.png.js";
import _modDef21258 from "../../../../../../discord_assets/assets/mana/asset-library/generated/AvatarMoatmonsturrExample-3x.png.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
class AvatarMoatmonsturrExample {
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
      const size = { width, height, scale: num, intrinsicWidth: 100, intrinsicHeight: 100 };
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
let obj = { 1: null, 2: { uri: _modDef21256 }, 3: null };
let obj2 = { uri: _modDef21256 };
obj[2] = { uri: _modDef21257 };
const obj3 = { uri: _modDef21257 };
obj[3] = { uri: _modDef21258 };
AvatarMoatmonsturrExample.asset = { kind: "illustration", width: 100, height: 100 };
let size = fn(2);
const result = size.fileFinishedImporting(
  "design/components/mana-assets/native/generated/AvatarMoatmonsturrExample.native.tsx",
);

export { AvatarMoatmonsturrExample };
