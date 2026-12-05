// === Module 19141: CaterpillarIllocon ===

// Module 19141 (CaterpillarIllocon)
import FastImageDefault from "FastImage" /* 5903 */;
import assetHelpers from "assetHelpers" /* 6899 */;
import _modDef19142 from "module_19142" /* 19142 */;
import _modDef19143 from "module_19143" /* 19143 */;
import _modDef19144 from "module_19144" /* 19144 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19142 }, 3: null };
const obj2 = { uri: _modDef19142 };
obj[2] = { uri: _modDef19143 };
const obj3 = { uri: _modDef19143 };
obj[3] = { uri: _modDef19144 };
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
  obj.source = num(6899).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}