// === Module 17309: WizardHatAndBookSpotIllustration ===

// Module 17309 (WizardHatAndBookSpotIllustration)
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef17310 from "module_17310" /* 17310 */;
import _modDef17311 from "module_17311" /* 17311 */;
import _modDef17312 from "module_17312" /* 17312 */;
import noop from "module_19" /* 19 */;

require = fn;
class WizardHatAndBookSpotIllustration {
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
let obj = { 1: null, 2: { uri: _modDef17310 }, 3: null };
let obj2 = { uri: _modDef17310 };
obj[2] = { uri: _modDef17311 };
const obj3 = { uri: _modDef17311 };
obj[3] = { uri: _modDef17312 };
WizardHatAndBookSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WizardHatAndBookSpotIllustration.native.tsx");

export { WizardHatAndBookSpotIllustration };