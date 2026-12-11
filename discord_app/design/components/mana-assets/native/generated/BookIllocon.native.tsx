// === Module 13728: BookIllocon ===

// Module 13728 (BookIllocon)
import FastImageDefault from "FastImage" /* 5955 */;
import assetHelpers from "assetHelpers" /* 6951 */;
import _modDef13729 from "module_13729" /* 13729 */;
import _modDef13730 from "module_13730" /* 13730 */;
import _modDef13731 from "module_13731" /* 13731 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13729 }, 3: null };
const obj2 = { uri: _modDef13729 };
obj[2] = { uri: _modDef13730 };
const obj3 = { uri: _modDef13730 };
obj[3] = { uri: _modDef13731 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BookIllocon.native.tsx");

export function BookIllocon(size) {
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