// === Module 19618: FrogIllocon ===

// Module 19618 (FrogIllocon)
import FastImageDefault from "FastImage" /* 6051 */;
import assetHelpers from "assetHelpers" /* 7052 */;
import _modDef19619 from "module_19619" /* 19619 */;
import _modDef19620 from "module_19620" /* 19620 */;
import _modDef19621 from "module_19621" /* 19621 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19619 }, 3: null };
const obj2 = { uri: _modDef19619 };
obj[2] = { uri: _modDef19620 };
const obj3 = { uri: _modDef19620 };
obj[3] = { uri: _modDef19621 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FrogIllocon.native.tsx");

export function FrogIllocon(size) {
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
  obj.source = num(7052).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  obj.resizeMode = resizeMode;
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}