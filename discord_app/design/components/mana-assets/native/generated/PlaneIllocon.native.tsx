// === Module 21260: PlaneIllocon ===

// Module 21260 (PlaneIllocon)
import FastImageDefault from "FastImage" /* 6027 */;
import assetHelpers from "assetHelpers" /* 7027 */;
import _modDef13593 from "module_13593" /* 13593 */;
import _modDef21261 from "module_21261" /* 21261 */;
import _modDef21262 from "module_21262" /* 21262 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef21261 }, 3: null };
const obj2 = { uri: _modDef21261 };
obj[2] = { uri: _modDef13593 };
const obj3 = { uri: _modDef13593 };
obj[3] = { uri: _modDef21262 };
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
  obj.source = num(7027).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}