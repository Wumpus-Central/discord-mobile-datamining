// === Module 13472: ControllerIllocon ===

// Module 13472 (ControllerIllocon)
import FastImageDefault from "FastImage" /* 5866 */;
import assetHelpers from "assetHelpers" /* 6859 */;
import _modDef13473 from "module_13473" /* 13473 */;
import _modDef13474 from "module_13474" /* 13474 */;
import _modDef13475 from "module_13475" /* 13475 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13473 }, 3: null };
const obj2 = { uri: _modDef13473 };
obj[2] = { uri: _modDef13474 };
const obj3 = { uri: _modDef13474 };
obj[3] = { uri: _modDef13475 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ControllerIllocon.native.tsx");

export function ControllerIllocon(size) {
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