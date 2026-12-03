// === Module 18935: CaterpillarIllocon ===

// Module 18935 (CaterpillarIllocon)
import FastImageDefault from "FastImage" /* 5864 */;
import assetHelpers from "assetHelpers" /* 6856 */;
import _modDef18936 from "module_18936" /* 18936 */;
import _modDef18937 from "module_18937" /* 18937 */;
import _modDef18938 from "module_18938" /* 18938 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef18936 }, 3: null };
const obj2 = { uri: _modDef18936 };
obj[2] = { uri: _modDef18937 };
const obj3 = { uri: _modDef18937 };
obj[3] = { uri: _modDef18938 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CaterpillarIllocon.native.tsx");

export function CaterpillarIllocon(size) {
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