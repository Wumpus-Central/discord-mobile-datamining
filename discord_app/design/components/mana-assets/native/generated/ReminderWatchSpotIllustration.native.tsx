// === Module 11941: ReminderWatchSpotIllustration ===

// Module 11941 (ReminderWatchSpotIllustration)
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef11942 from "module_11942" /* 11942 */;
import _modDef11943 from "module_11943" /* 11943 */;
import _modDef11944 from "module_11944" /* 11944 */;
import noop from "module_19" /* 19 */;

require = fn;
class ReminderWatchSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef11942 }, 3: null };
let obj2 = { uri: _modDef11942 };
obj[2] = { uri: _modDef11943 };
const obj3 = { uri: _modDef11943 };
obj[3] = { uri: _modDef11944 };
ReminderWatchSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ReminderWatchSpotIllustration.native.tsx");

export { ReminderWatchSpotIllustration };