// === Module 19537: BunnyIllocon ===

// Module 19537 (BunnyIllocon)
import FastImageDefault from "FastImage" /* 6042 */;
import assetHelpers from "assetHelpers" /* 7042 */;
import _modDef19538 from "module_19538" /* 19538 */;
import _modDef19539 from "module_19539" /* 19539 */;
import _modDef19540 from "module_19540" /* 19540 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19538 }, 3: null };
const obj2 = { uri: _modDef19538 };
obj[2] = { uri: _modDef19539 };
const obj3 = { uri: _modDef19539 };
obj[3] = { uri: _modDef19540 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BunnyIllocon.native.tsx");

export function BunnyIllocon(size) {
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