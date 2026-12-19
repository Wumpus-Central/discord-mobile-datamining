// === Module 12647: GuildInviteAbstractUI ===

// Module 12647 (GuildInviteAbstractUI)
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef12648 from "module_12648" /* 12648 */;
import _modDef12649 from "module_12649" /* 12649 */;
import _modDef12650 from "module_12650" /* 12650 */;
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
let obj = { 1: null, 2: { uri: _modDef12648 }, 3: null };
let obj2 = { uri: _modDef12648 };
obj[2] = { uri: _modDef12649 };
const obj3 = { uri: _modDef12649 };
obj[3] = { uri: _modDef12650 };
GuildInviteAbstractUI.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GuildInviteAbstractUI.native.tsx");

export { GuildInviteAbstractUI };