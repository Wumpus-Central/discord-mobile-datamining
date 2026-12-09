// === Module 19252: CaterpillarIllocon ===

// Module 19252 (CaterpillarIllocon)
import FastImageDefault from "FastImage" /* 5921 */;
import assetHelpers from "assetHelpers" /* 6917 */;
import _modDef19253 from "module_19253" /* 19253 */;
import _modDef19254 from "module_19254" /* 19254 */;
import _modDef19255 from "module_19255" /* 19255 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19253 }, 3: null };
const obj2 = { uri: _modDef19253 };
obj[2] = { uri: _modDef19254 };
const obj3 = { uri: _modDef19254 };
obj[3] = { uri: _modDef19255 };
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
  obj.source = num(6917).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}