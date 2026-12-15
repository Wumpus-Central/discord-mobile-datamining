// === Module 13827: ControllerIllocon ===

// Module 13827 (ControllerIllocon)
import FastImageDefault from "FastImage" /* 6022 */;
import assetHelpers from "assetHelpers" /* 7021 */;
import _modDef13828 from "module_13828" /* 13828 */;
import _modDef13829 from "module_13829" /* 13829 */;
import _modDef13830 from "module_13830" /* 13830 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13828 }, 3: null };
const obj2 = { uri: _modDef13828 };
obj[2] = { uri: _modDef13829 };
const obj3 = { uri: _modDef13829 };
obj[3] = { uri: _modDef13830 };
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
  obj.source = num(7021).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}