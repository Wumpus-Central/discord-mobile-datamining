// === Module 19634: ButterflyIllocon ===

// Module 19634 (ButterflyIllocon)
import FastImageDefault from "FastImage" /* 6051 */;
import assetHelpers from "assetHelpers" /* 7052 */;
import _modDef19635 from "module_19635" /* 19635 */;
import _modDef19636 from "module_19636" /* 19636 */;
import _modDef19637 from "module_19637" /* 19637 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19635 }, 3: null };
const obj2 = { uri: _modDef19635 };
obj[2] = { uri: _modDef19636 };
const obj3 = { uri: _modDef19636 };
obj[3] = { uri: _modDef19637 };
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
  obj.source = num(7052).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}