// === Module 12757: GuildFallbackAbstractUI ===

// Module 12757 (GuildFallbackAbstractUI)
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef12758 from "module_12758" /* 12758 */;
import _modDef12759 from "module_12759" /* 12759 */;
import _modDef12760 from "module_12760" /* 12760 */;
import noop from "module_19" /* 19 */;

require = fn;
class GuildFallbackAbstractUI {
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
let obj = { 1: null, 2: { uri: _modDef12758 }, 3: null };
let obj2 = { uri: _modDef12758 };
obj[2] = { uri: _modDef12759 };
const obj3 = { uri: _modDef12759 };
obj[3] = { uri: _modDef12760 };
GuildFallbackAbstractUI.asset = { kind: "illustration", width: 144, height: 144 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GuildFallbackAbstractUI.native.tsx");

export { GuildFallbackAbstractUI };