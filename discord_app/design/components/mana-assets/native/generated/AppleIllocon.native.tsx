// === Module 13835: AppleIllocon ===

// Module 13835 (AppleIllocon)
import FastImageDefault from "FastImage" /* 6022 */;
import assetHelpers from "assetHelpers" /* 7021 */;
import _modDef13836 from "module_13836" /* 13836 */;
import _modDef13837 from "module_13837" /* 13837 */;
import _modDef13838 from "module_13838" /* 13838 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13836 }, 3: null };
const obj2 = { uri: _modDef13836 };
obj[2] = { uri: _modDef13837 };
const obj3 = { uri: _modDef13837 };
obj[3] = { uri: _modDef13838 };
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
  obj.source = num(7021).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}