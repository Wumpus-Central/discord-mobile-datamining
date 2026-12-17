// === Module 19549: ButterflyIllocon ===

// Module 19549 (ButterflyIllocon)
import FastImageDefault from "FastImage" /* 6042 */;
import assetHelpers from "assetHelpers" /* 7042 */;
import _modDef19550 from "module_19550" /* 19550 */;
import _modDef19551 from "module_19551" /* 19551 */;
import _modDef19552 from "module_19552" /* 19552 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19550 }, 3: null };
const obj2 = { uri: _modDef19550 };
obj[2] = { uri: _modDef19551 };
const obj3 = { uri: _modDef19551 };
obj[3] = { uri: _modDef19552 };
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
  obj.source = num(7042).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}