// === Module 19472: SnailIllocon ===

// Module 19472 (SnailIllocon)
import FastImageDefault from "FastImage" /* 6022 */;
import assetHelpers from "assetHelpers" /* 7021 */;
import _modDef19473 from "module_19473" /* 19473 */;
import _modDef19474 from "module_19474" /* 19474 */;
import _modDef19475 from "module_19475" /* 19475 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19473 }, 3: null };
const obj2 = { uri: _modDef19473 };
obj[2] = { uri: _modDef19474 };
const obj3 = { uri: _modDef19474 };
obj[3] = { uri: _modDef19475 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SnailIllocon.native.tsx");

export function SnailIllocon(size) {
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
  obj.source = num(7021).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}