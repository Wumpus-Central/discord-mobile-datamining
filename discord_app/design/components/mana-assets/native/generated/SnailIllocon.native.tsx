// === Module 19352: SnailIllocon ===

// Module 19352 (SnailIllocon)
import FastImageDefault from "FastImage" /* 5930 */;
import assetHelpers from "assetHelpers" /* 6924 */;
import _modDef19353 from "module_19353" /* 19353 */;
import _modDef19354 from "module_19354" /* 19354 */;
import _modDef19355 from "module_19355" /* 19355 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19353 }, 3: null };
const obj2 = { uri: _modDef19353 };
obj[2] = { uri: _modDef19354 };
const obj3 = { uri: _modDef19354 };
obj[3] = { uri: _modDef19355 };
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
  obj.source = num(6924).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}