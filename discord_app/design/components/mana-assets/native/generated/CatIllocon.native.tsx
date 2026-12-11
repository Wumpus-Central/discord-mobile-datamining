// === Module 19295: CatIllocon ===

// Module 19295 (CatIllocon)
import FastImageDefault from "FastImage" /* 5955 */;
import assetHelpers from "assetHelpers" /* 6951 */;
import _modDef19296 from "module_19296" /* 19296 */;
import _modDef19297 from "module_19297" /* 19297 */;
import _modDef19298 from "module_19298" /* 19298 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19296 }, 3: null };
const obj2 = { uri: _modDef19296 };
obj[2] = { uri: _modDef19297 };
const obj3 = { uri: _modDef19297 };
obj[3] = { uri: _modDef19298 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CatIllocon.native.tsx");

export function CatIllocon(size) {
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