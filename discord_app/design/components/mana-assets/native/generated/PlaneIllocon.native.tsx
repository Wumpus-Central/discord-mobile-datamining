// === Module 20987: PlaneIllocon ===

// Module 20987 (PlaneIllocon)
import FastImageDefault from "FastImage" /* 5866 */;
import assetHelpers from "assetHelpers" /* 6859 */;
import _modDef13223 from "module_13223" /* 13223 */;
import _modDef20988 from "module_20988" /* 20988 */;
import _modDef20989 from "module_20989" /* 20989 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20988 }, 3: null };
const obj2 = { uri: _modDef20988 };
obj[2] = { uri: _modDef13223 };
const obj3 = { uri: _modDef13223 };
obj[3] = { uri: _modDef20989 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PlaneIllocon.native.tsx");

export function PlaneIllocon(size) {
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