// === Module 18919: GoatIllocon ===

// Module 18919 (GoatIllocon)
import FastImageDefault from "FastImage" /* 5864 */;
import assetHelpers from "assetHelpers" /* 6856 */;
import _modDef18920 from "module_18920" /* 18920 */;
import _modDef18921 from "module_18921" /* 18921 */;
import _modDef18922 from "module_18922" /* 18922 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef18920 }, 3: null };
const obj2 = { uri: _modDef18920 };
obj[2] = { uri: _modDef18921 };
const obj3 = { uri: _modDef18921 };
obj[3] = { uri: _modDef18922 };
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
  obj.source = num(6856).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}