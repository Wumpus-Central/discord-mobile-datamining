// === Module 19504: SpiderIllocon ===

// Module 19504 (SpiderIllocon)
import FastImageDefault from "FastImage" /* 6022 */;
import assetHelpers from "assetHelpers" /* 7021 */;
import _modDef19505 from "module_19505" /* 19505 */;
import _modDef19506 from "module_19506" /* 19506 */;
import _modDef19507 from "module_19507" /* 19507 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19505 }, 3: null };
const obj2 = { uri: _modDef19505 };
obj[2] = { uri: _modDef19506 };
const obj3 = { uri: _modDef19506 };
obj[3] = { uri: _modDef19507 };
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
  obj.source = num(7021).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}