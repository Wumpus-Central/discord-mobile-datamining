// === Module 12817: GuildInviteAbstractUI ===

// Module 12817 (GuildInviteAbstractUI)
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef12818 from "module_12818" /* 12818 */;
import _modDef12819 from "module_12819" /* 12819 */;
import _modDef12820 from "module_12820" /* 12820 */;
import noop from "module_19" /* 19 */;

require = fn;
class GuildInviteAbstractUI {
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
let obj = { 1: null, 2: { uri: _modDef12818 }, 3: null };
let obj2 = { uri: _modDef12818 };
obj[2] = { uri: _modDef12819 };
const obj3 = { uri: _modDef12819 };
obj[3] = { uri: _modDef12820 };
GuildInviteAbstractUI.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GuildInviteAbstractUI.native.tsx");

export { GuildInviteAbstractUI };