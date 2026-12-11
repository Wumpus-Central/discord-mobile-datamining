// === Module 13730: PencilIllocon ===

// Module 13730 (PencilIllocon)
import FastImageDefault from "FastImage" /* 5958 */;
import assetHelpers from "assetHelpers" /* 6956 */;
import _modDef13603 from "module_13603" /* 13603 */;
import _modDef13731 from "module_13731" /* 13731 */;
import _modDef13732 from "module_13732" /* 13732 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13731 }, 3: null };
const obj2 = { uri: _modDef13731 };
obj[2] = { uri: _modDef13603 };
const obj3 = { uri: _modDef13603 };
obj[3] = { uri: _modDef13732 };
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
  obj.source = num(6956).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}