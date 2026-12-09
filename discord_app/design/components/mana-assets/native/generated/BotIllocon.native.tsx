// === Module 19272: BotIllocon ===

// Module 19272 (BotIllocon)
import FastImageDefault from "FastImage" /* 5921 */;
import assetHelpers from "assetHelpers" /* 6917 */;
import _modDef19273 from "module_19273" /* 19273 */;
import _modDef19274 from "module_19274" /* 19274 */;
import _modDef19275 from "module_19275" /* 19275 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19273 }, 3: null };
const obj2 = { uri: _modDef19273 };
obj[2] = { uri: _modDef19274 };
const obj3 = { uri: _modDef19274 };
obj[3] = { uri: _modDef19275 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BotIllocon.native.tsx");

export function BotIllocon(size) {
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