// === Module 19869: ShopIllocon ===

// Module 19869 (ShopIllocon)
import FastImageDefault from "FastImage" /* 5955 */;
import assetHelpers from "assetHelpers" /* 6951 */;
import _modDef19870 from "module_19870" /* 19870 */;
import _modDef19871 from "module_19871" /* 19871 */;
import _modDef19872 from "module_19872" /* 19872 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19870 }, 3: null };
const obj2 = { uri: _modDef19870 };
obj[2] = { uri: _modDef19871 };
const obj3 = { uri: _modDef19871 };
obj[3] = { uri: _modDef19872 };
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
  obj.source = num(6951).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}