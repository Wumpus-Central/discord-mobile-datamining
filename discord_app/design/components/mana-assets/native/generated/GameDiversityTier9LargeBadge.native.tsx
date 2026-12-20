// === Module 16199: GameDiversityTier9LargeBadge ===

// Module 16199 (GameDiversityTier9LargeBadge)
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef16200 from "module_16200" /* 16200 */;
import _modDef16201 from "module_16201" /* 16201 */;
import _modDef16202 from "module_16202" /* 16202 */;
import noop from "module_19" /* 19 */;

require = fn;
class GameDiversityTier9LargeBadge {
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
let obj = { 1: null, 2: { uri: _modDef16200 }, 3: null };
let obj2 = { uri: _modDef16200 };
obj[2] = { uri: _modDef16201 };
const obj3 = { uri: _modDef16201 };
obj[3] = { uri: _modDef16202 };
GameDiversityTier9LargeBadge.asset = { kind: "illustration", width: 156, height: 100 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GameDiversityTier9LargeBadge.native.tsx");

export { GameDiversityTier9LargeBadge };