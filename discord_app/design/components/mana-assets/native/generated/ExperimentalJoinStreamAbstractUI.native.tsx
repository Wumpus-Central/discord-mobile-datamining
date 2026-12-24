// === Module 14970: ExperimentalJoinStreamAbstractUI ===

// Module 14970 (ExperimentalJoinStreamAbstractUI)
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef14971 from "module_14971" /* 14971 */;
import _modDef14972 from "module_14972" /* 14972 */;
import _modDef14973 from "module_14973" /* 14973 */;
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
let obj = { 1: null, 2: { uri: _modDef14971 }, 3: null };
let obj2 = { uri: _modDef14971 };
obj[2] = { uri: _modDef14972 };
const obj3 = { uri: _modDef14972 };
obj[3] = { uri: _modDef14973 };
ExperimentalJoinStreamAbstractUI.asset = { kind: "illustration", width: 360, height: 202 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ExperimentalJoinStreamAbstractUI.native.tsx");

export { ExperimentalJoinStreamAbstractUI };