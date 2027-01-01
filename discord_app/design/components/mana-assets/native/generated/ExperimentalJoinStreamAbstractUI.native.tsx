// === Module 15149: ExperimentalJoinStreamAbstractUI ===

// Module 15149 (ExperimentalJoinStreamAbstractUI)
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef15150 from "module_15150" /* 15150 */;
import _modDef15151 from "module_15151" /* 15151 */;
import _modDef15152 from "module_15152" /* 15152 */;
import noop from "module_19" /* 19 */;

require = fn;
class ExperimentalJoinStreamAbstractUI {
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
      const size = { width, height, scale: num, intrinsicWidth: 360, intrinsicHeight: 202 };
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
let obj = { 1: null, 2: { uri: _modDef15150 }, 3: null };
let obj2 = { uri: _modDef15150 };
obj[2] = { uri: _modDef15151 };
const obj3 = { uri: _modDef15151 };
obj[3] = { uri: _modDef15152 };
ExperimentalJoinStreamAbstractUI.asset = { kind: "illustration", width: 360, height: 202 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ExperimentalJoinStreamAbstractUI.native.tsx");

export { ExperimentalJoinStreamAbstractUI };