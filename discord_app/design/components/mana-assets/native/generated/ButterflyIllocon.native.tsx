// === Module 19145: ButterflyIllocon ===

// Module 19145 (ButterflyIllocon)
import FastImageDefault from "FastImage" /* 5903 */;
import assetHelpers from "assetHelpers" /* 6899 */;
import _modDef19146 from "module_19146" /* 19146 */;
import _modDef19147 from "module_19147" /* 19147 */;
import _modDef19148 from "module_19148" /* 19148 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19146 }, 3: null };
const obj2 = { uri: _modDef19146 };
obj[2] = { uri: _modDef19147 };
const obj3 = { uri: _modDef19147 };
obj[3] = { uri: _modDef19148 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ButterflyIllocon.native.tsx");

export function ButterflyIllocon(size) {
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
  obj.source = num(6899).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}