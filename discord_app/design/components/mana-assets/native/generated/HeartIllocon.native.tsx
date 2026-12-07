// === Module 13646: HeartIllocon ===

// Module 13646 (HeartIllocon)
import FastImageDefault from "FastImage" /* 5904 */;
import assetHelpers from "assetHelpers" /* 6900 */;
import _modDef13647 from "module_13647" /* 13647 */;
import _modDef13648 from "module_13648" /* 13648 */;
import _modDef13649 from "module_13649" /* 13649 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13647 }, 3: null };
const obj2 = { uri: _modDef13647 };
obj[2] = { uri: _modDef13648 };
const obj3 = { uri: _modDef13648 };
obj[3] = { uri: _modDef13649 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/HeartIllocon.native.tsx");

export function HeartIllocon(size) {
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
  obj.source = num(6900).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}