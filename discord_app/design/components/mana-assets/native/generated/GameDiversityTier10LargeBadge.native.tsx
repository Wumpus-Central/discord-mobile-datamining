// === Module 16200: GameDiversityTier10LargeBadge ===

// Module 16200 (GameDiversityTier10LargeBadge)
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef16201 from "module_16201" /* 16201 */;
import _modDef16202 from "module_16202" /* 16202 */;
import _modDef16203 from "module_16203" /* 16203 */;
import noop from "module_19" /* 19 */;

require = fn;
class GameDiversityTier10LargeBadge {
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
      const size = { width, height, scale: num, intrinsicWidth: 156, intrinsicHeight: 100 };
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
let obj = { 1: null, 2: { uri: _modDef16201 }, 3: null };
let obj2 = { uri: _modDef16201 };
obj[2] = { uri: _modDef16202 };
const obj3 = { uri: _modDef16202 };
obj[3] = { uri: _modDef16203 };
GameDiversityTier10LargeBadge.asset = { kind: "illustration", width: 156, height: 100 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GameDiversityTier10LargeBadge.native.tsx");

export { GameDiversityTier10LargeBadge };