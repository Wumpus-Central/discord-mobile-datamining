// === Module 13724: AppleIllocon ===

// Module 13724 (AppleIllocon)
import FastImageDefault from "FastImage" /* 5955 */;
import assetHelpers from "assetHelpers" /* 6951 */;
import _modDef13725 from "module_13725" /* 13725 */;
import _modDef13726 from "module_13726" /* 13726 */;
import _modDef13727 from "module_13727" /* 13727 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13725 }, 3: null };
const obj2 = { uri: _modDef13725 };
obj[2] = { uri: _modDef13726 };
const obj3 = { uri: _modDef13726 };
obj[3] = { uri: _modDef13727 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AppleIllocon.native.tsx");

export function AppleIllocon(size) {
  let num = size.size;
  ({ accessible, accessibilityLabel, resizeMode } = size);
  if (num === undefined) {
    num = 64;
  }
  items = [num];
  const memo = noop.useMemo(() => {
    const size = { width: num, height: num, intrinsicWidth: 64, intrinsicHeight: 64 };
    return assetHelpers.getAssetSizeStyle(size);
  }, items);
  obj = { fadeDuration: 0, source: null, style: null, accessible: null, accessibilityLabel: null, resizeMode: null };
  obj.source = num(6951).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}