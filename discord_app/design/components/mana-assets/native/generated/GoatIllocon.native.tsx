// === Module 19171: GoatIllocon ===

// Module 19171 (GoatIllocon)
import FastImageDefault from "FastImage" /* 5904 */;
import assetHelpers from "assetHelpers" /* 6900 */;
import _modDef19172 from "module_19172" /* 19172 */;
import _modDef19173 from "module_19173" /* 19173 */;
import _modDef19174 from "module_19174" /* 19174 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19172 }, 3: null };
const obj2 = { uri: _modDef19172 };
obj[2] = { uri: _modDef19173 };
const obj3 = { uri: _modDef19173 };
obj[3] = { uri: _modDef19174 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GoatIllocon.native.tsx");

export function GoatIllocon(size) {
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