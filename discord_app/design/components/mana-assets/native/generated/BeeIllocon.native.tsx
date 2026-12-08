// === Module 19216: BeeIllocon ===

// Module 19216 (BeeIllocon)
import FastImageDefault from "FastImage" /* 5907 */;
import assetHelpers from "assetHelpers" /* 6903 */;
import _modDef19217 from "module_19217" /* 19217 */;
import _modDef19218 from "module_19218" /* 19218 */;
import _modDef19219 from "module_19219" /* 19219 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19217 }, 3: null };
const obj2 = { uri: _modDef19217 };
obj[2] = { uri: _modDef19218 };
const obj3 = { uri: _modDef19218 };
obj[3] = { uri: _modDef19219 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BeeIllocon.native.tsx");

export function BeeIllocon(size) {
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
  obj.source = num(6903).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}