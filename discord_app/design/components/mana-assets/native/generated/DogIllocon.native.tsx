// === Module 19379: DogIllocon ===

// Module 19379 (DogIllocon)
import FastImageDefault from "FastImage" /* 5958 */;
import assetHelpers from "assetHelpers" /* 6957 */;
import _modDef19380 from "module_19380" /* 19380 */;
import _modDef19381 from "module_19381" /* 19381 */;
import _modDef19382 from "module_19382" /* 19382 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19380 }, 3: null };
const obj2 = { uri: _modDef19380 };
obj[2] = { uri: _modDef19381 };
const obj3 = { uri: _modDef19381 };
obj[3] = { uri: _modDef19382 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/DogIllocon.native.tsx");

export function DogIllocon(size) {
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
  obj.source = num(6957).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}