// === Module 19518: ButterflyIllocon ===

// Module 19518 (ButterflyIllocon)
import FastImageDefault from "FastImage" /* 6027 */;
import assetHelpers from "assetHelpers" /* 7027 */;
import _modDef19519 from "module_19519" /* 19519 */;
import _modDef19520 from "module_19520" /* 19520 */;
import _modDef19521 from "module_19521" /* 19521 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19519 }, 3: null };
const obj2 = { uri: _modDef19519 };
obj[2] = { uri: _modDef19520 };
const obj3 = { uri: _modDef19520 };
obj[3] = { uri: _modDef19521 };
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
  obj.source = num(7027).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}