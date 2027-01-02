// === Module 10874: WinnerTrophyBadge ===

// Module 10874 (WinnerTrophyBadge)
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef10875 from "module_10875" /* 10875 */;
import _modDef10876 from "module_10876" /* 10876 */;
import _modDef10877 from "module_10877" /* 10877 */;
import noop from "module_19" /* 19 */;

require = fn;
class WinnerTrophyBadge {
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
      const size = { width, height, scale: num, intrinsicWidth: 24, intrinsicHeight: 24 };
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
let obj = { 1: null, 2: { uri: _modDef10875 }, 3: null };
let obj2 = { uri: _modDef10875 };
obj[2] = { uri: _modDef10876 };
const obj3 = { uri: _modDef10876 };
obj[3] = { uri: _modDef10877 };
WinnerTrophyBadge.asset = { kind: "illustration", width: 24, height: 24 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WinnerTrophyBadge.native.tsx");

export { WinnerTrophyBadge };