// === Module 19236: GoatIllocon ===

// Module 19236 (GoatIllocon)
import FastImageDefault from "FastImage" /* 5921 */;
import assetHelpers from "assetHelpers" /* 6917 */;
import _modDef19237 from "module_19237" /* 19237 */;
import _modDef19238 from "module_19238" /* 19238 */;
import _modDef19239 from "module_19239" /* 19239 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19237 }, 3: null };
const obj2 = { uri: _modDef19237 };
obj[2] = { uri: _modDef19238 };
const obj3 = { uri: _modDef19238 };
obj[3] = { uri: _modDef19239 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GoatIllocon.native.tsx");

export function GoatIllocon(size) {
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
  obj.source = num(6917).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}