// === Module 10859: MedalFirstBadge ===

// Module 10859 (MedalFirstBadge)
import assetHelpers from "assetHelpers" /* 7120 */;
import _modDef10860 from "module_10860" /* 10860 */;
import _modDef10861 from "module_10861" /* 10861 */;
import _modDef10862 from "module_10862" /* 10862 */;
import noop from "module_19" /* 19 */;

require = fn;
class MedalFirstBadge {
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
let obj = { 1: null, 2: { uri: _modDef10860 }, 3: null };
let obj2 = { uri: _modDef10860 };
obj[2] = { uri: _modDef10861 };
const obj3 = { uri: _modDef10861 };
obj[3] = { uri: _modDef10862 };
MedalFirstBadge.asset = { kind: "illustration", width: 24, height: 24 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/MedalFirstBadge.native.tsx");

export { MedalFirstBadge };