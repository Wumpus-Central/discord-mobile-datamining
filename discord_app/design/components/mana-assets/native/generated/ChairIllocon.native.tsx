// === Module 13497: ChairIllocon ===

// Module 13497 (ChairIllocon)
import FastImageDefault from "FastImage" /* 5866 */;
import assetHelpers from "assetHelpers" /* 6859 */;
import _modDef13498 from "module_13498" /* 13498 */;
import _modDef13499 from "module_13499" /* 13499 */;
import _modDef13500 from "module_13500" /* 13500 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13498 }, 3: null };
const obj2 = { uri: _modDef13498 };
obj[2] = { uri: _modDef13499 };
const obj3 = { uri: _modDef13499 };
obj[3] = { uri: _modDef13500 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ChairIllocon.native.tsx");

export function ChairIllocon(size) {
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
  obj.source = num(6859).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}