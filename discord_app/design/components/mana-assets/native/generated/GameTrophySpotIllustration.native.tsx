// === Module 17798: GameTrophySpotIllustration ===

// Module 17798 (GameTrophySpotIllustration)
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef17799 from "module_17799" /* 17799 */;
import _modDef17800 from "module_17800" /* 17800 */;
import _modDef17801 from "module_17801" /* 17801 */;
import noop from "module_19" /* 19 */;

require = fn;
class GameTrophySpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef17799 }, 3: null };
let obj2 = { uri: _modDef17799 };
obj[2] = { uri: _modDef17800 };
const obj3 = { uri: _modDef17800 };
obj[3] = { uri: _modDef17801 };
GameTrophySpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GameTrophySpotIllustration.native.tsx");

export { GameTrophySpotIllustration };