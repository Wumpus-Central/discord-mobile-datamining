// === Module 21059: PlaneIllocon ===

// Module 21059 (PlaneIllocon)
import FastImageDefault from "FastImage" /* 5930 */;
import assetHelpers from "assetHelpers" /* 6924 */;
import _modDef13290 from "module_13290" /* 13290 */;
import _modDef21060 from "module_21060" /* 21060 */;
import _modDef21061 from "module_21061" /* 21061 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef21060 }, 3: null };
const obj2 = { uri: _modDef21060 };
obj[2] = { uri: _modDef13290 };
const obj3 = { uri: _modDef13290 };
obj[3] = { uri: _modDef21061 };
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
  obj.source = num(6924).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}