// === Module 19365: BunnyIllocon ===

// Module 19365 (BunnyIllocon)
import FastImageDefault from "FastImage" /* 5930 */;
import assetHelpers from "assetHelpers" /* 6926 */;
import _modDef19366 from "module_19366" /* 19366 */;
import _modDef19367 from "module_19367" /* 19367 */;
import _modDef19368 from "module_19368" /* 19368 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19366 }, 3: null };
const obj2 = { uri: _modDef19366 };
obj[2] = { uri: _modDef19367 };
const obj3 = { uri: _modDef19367 };
obj[3] = { uri: _modDef19368 };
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
  obj.source = num(6926).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}