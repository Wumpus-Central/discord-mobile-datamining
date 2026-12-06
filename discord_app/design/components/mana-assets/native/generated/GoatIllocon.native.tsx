// === Module 19126: GoatIllocon ===

// Module 19126 (GoatIllocon)
import FastImageDefault from "FastImage" /* 5903 */;
import assetHelpers from "assetHelpers" /* 6899 */;
import _modDef19127 from "module_19127" /* 19127 */;
import _modDef19128 from "module_19128" /* 19128 */;
import _modDef19129 from "module_19129" /* 19129 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19127 }, 3: null };
const obj2 = { uri: _modDef19127 };
obj[2] = { uri: _modDef19128 };
const obj3 = { uri: _modDef19128 };
obj[3] = { uri: _modDef19129 };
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
  obj.source = num(6899).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}