// === Module 13469: PencilIllocon ===

// Module 13469 (PencilIllocon)
import FastImageDefault from "FastImage" /* 5866 */;
import assetHelpers from "assetHelpers" /* 6859 */;
import _modDef13339 from "module_13339" /* 13339 */;
import _modDef13470 from "module_13470" /* 13470 */;
import _modDef13471 from "module_13471" /* 13471 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13470 }, 3: null };
const obj2 = { uri: _modDef13470 };
obj[2] = { uri: _modDef13339 };
const obj3 = { uri: _modDef13339 };
obj[3] = { uri: _modDef13471 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PencilIllocon.native.tsx");

export function PencilIllocon(size) {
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