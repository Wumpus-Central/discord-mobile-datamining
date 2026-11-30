// === Module 19321: ShopIllocon ===

// Module 19321 (ShopIllocon)
import FastImageDefault from "FastImage" /* 5731 */;
import assetHelpers from "assetHelpers" /* 7262 */;
import _modDef19322 from "module_19322" /* 19322 */;
import _modDef19323 from "module_19323" /* 19323 */;
import _modDef19324 from "module_19324" /* 19324 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19322 }, 3: null };
const obj2 = { uri: _modDef19322 };
obj[2] = { uri: _modDef19323 };
const obj3 = { uri: _modDef19323 };
obj[3] = { uri: _modDef19324 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ShopIllocon.native.tsx");

export function ShopIllocon(size) {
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
  obj.source = num(7262).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}