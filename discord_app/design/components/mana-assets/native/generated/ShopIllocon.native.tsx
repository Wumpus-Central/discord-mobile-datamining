// === Module 19754: ShopIllocon ===

// Module 19754 (ShopIllocon)
import FastImageDefault from "FastImage" /* 5904 */;
import assetHelpers from "assetHelpers" /* 6900 */;
import _modDef19755 from "module_19755" /* 19755 */;
import _modDef19756 from "module_19756" /* 19756 */;
import _modDef19757 from "module_19757" /* 19757 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19755 }, 3: null };
const obj2 = { uri: _modDef19755 };
obj[2] = { uri: _modDef19756 };
const obj3 = { uri: _modDef19756 };
obj[3] = { uri: _modDef19757 };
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
  obj.source = num(6900).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}