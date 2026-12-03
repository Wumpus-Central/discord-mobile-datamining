// === Module 18927: BunnyIllocon ===

// Module 18927 (BunnyIllocon)
import FastImageDefault from "FastImage" /* 5864 */;
import assetHelpers from "assetHelpers" /* 6856 */;
import _modDef18928 from "module_18928" /* 18928 */;
import _modDef18929 from "module_18929" /* 18929 */;
import _modDef18930 from "module_18930" /* 18930 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef18928 }, 3: null };
const obj2 = { uri: _modDef18928 };
obj[2] = { uri: _modDef18929 };
const obj3 = { uri: _modDef18929 };
obj[3] = { uri: _modDef18930 };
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
  obj.source = num(6856).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}