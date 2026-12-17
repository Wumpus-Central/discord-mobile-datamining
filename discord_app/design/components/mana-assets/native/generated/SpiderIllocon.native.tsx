// === Module 19557: SpiderIllocon ===

// Module 19557 (SpiderIllocon)
import FastImageDefault from "FastImage" /* 6042 */;
import assetHelpers from "assetHelpers" /* 7042 */;
import _modDef19558 from "module_19558" /* 19558 */;
import _modDef19559 from "module_19559" /* 19559 */;
import _modDef19560 from "module_19560" /* 19560 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19558 }, 3: null };
const obj2 = { uri: _modDef19558 };
obj[2] = { uri: _modDef19559 };
const obj3 = { uri: _modDef19559 };
obj[3] = { uri: _modDef19560 };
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
  obj.source = num(7042).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}