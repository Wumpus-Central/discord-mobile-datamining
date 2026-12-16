// === Module 13848: BookIllocon ===

// Module 13848 (BookIllocon)
import FastImageDefault from "FastImage" /* 6027 */;
import assetHelpers from "assetHelpers" /* 7027 */;
import _modDef13849 from "module_13849" /* 13849 */;
import _modDef13850 from "module_13850" /* 13850 */;
import _modDef13851 from "module_13851" /* 13851 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13849 }, 3: null };
const obj2 = { uri: _modDef13849 };
obj[2] = { uri: _modDef13850 };
const obj3 = { uri: _modDef13850 };
obj[3] = { uri: _modDef13851 };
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
  obj.source = num(7027).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}