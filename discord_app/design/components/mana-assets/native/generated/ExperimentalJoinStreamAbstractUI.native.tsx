// === Module 15055: ExperimentalJoinStreamAbstractUI ===

// Module 15055 (ExperimentalJoinStreamAbstractUI)
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef15056 from "module_15056" /* 15056 */;
import _modDef15057 from "module_15057" /* 15057 */;
import _modDef15058 from "module_15058" /* 15058 */;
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
let obj = { 1: null, 2: { uri: _modDef15056 }, 3: null };
let obj2 = { uri: _modDef15056 };
obj[2] = { uri: _modDef15057 };
const obj3 = { uri: _modDef15057 };
obj[3] = { uri: _modDef15058 };
ExperimentalJoinStreamAbstractUI.asset = { kind: "illustration", width: 360, height: 202 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ExperimentalJoinStreamAbstractUI.native.tsx");

export { ExperimentalJoinStreamAbstractUI };