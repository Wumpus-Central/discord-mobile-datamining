// === Module 13941: PaintIllocon ===

// Module 13941 (PaintIllocon)
import FastImageDefault from "FastImage" /* 6051 */;
import assetHelpers from "assetHelpers" /* 7052 */;
import _modDef13942 from "module_13942" /* 13942 */;
import _modDef13943 from "module_13943" /* 13943 */;
import _modDef13944 from "module_13944" /* 13944 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13942 }, 3: null };
const obj2 = { uri: _modDef13942 };
obj[2] = { uri: _modDef13943 };
const obj3 = { uri: _modDef13943 };
obj[3] = { uri: _modDef13944 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PaintIllocon.native.tsx");

export function PaintIllocon(size) {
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
  obj.source = num(7052).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}