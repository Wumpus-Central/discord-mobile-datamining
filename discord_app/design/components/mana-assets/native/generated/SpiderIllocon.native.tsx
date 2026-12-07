// === Module 19199: SpiderIllocon ===

// Module 19199 (SpiderIllocon)
import FastImageDefault from "FastImage" /* 5904 */;
import assetHelpers from "assetHelpers" /* 6900 */;
import _modDef19200 from "module_19200" /* 19200 */;
import _modDef19201 from "module_19201" /* 19201 */;
import _modDef19202 from "module_19202" /* 19202 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19200 }, 3: null };
const obj2 = { uri: _modDef19200 };
obj[2] = { uri: _modDef19201 };
const obj3 = { uri: _modDef19201 };
obj[3] = { uri: _modDef19202 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SpiderIllocon.native.tsx");

export function SpiderIllocon(size) {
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