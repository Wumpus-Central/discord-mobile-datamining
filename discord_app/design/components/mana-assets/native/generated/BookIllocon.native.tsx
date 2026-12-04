// === Module 13550: BookIllocon ===

// Module 13550 (BookIllocon)
import FastImageDefault from "FastImage" /* 5930 */;
import assetHelpers from "assetHelpers" /* 6924 */;
import _modDef13551 from "module_13551" /* 13551 */;
import _modDef13552 from "module_13552" /* 13552 */;
import _modDef13553 from "module_13553" /* 13553 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13551 }, 3: null };
const obj2 = { uri: _modDef13551 };
obj[2] = { uri: _modDef13552 };
const obj3 = { uri: _modDef13552 };
obj[3] = { uri: _modDef13553 };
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
  obj.source = num(6924).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}