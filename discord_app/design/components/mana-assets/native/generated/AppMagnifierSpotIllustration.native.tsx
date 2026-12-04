// === Module 20640: AppMagnifierSpotIllustration ===

// Module 20640 (AppMagnifierSpotIllustration)
import assetHelpers from "assetHelpers" /* 6926 */;
import _modDef20641 from "module_20641" /* 20641 */;
import _modDef20642 from "module_20642" /* 20642 */;
import _modDef20643 from "module_20643" /* 20643 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20641 }, 3: null };
let obj2 = { uri: _modDef20641 };
obj[2] = { uri: _modDef20642 };
const obj3 = { uri: _modDef20642 };
obj[3] = { uri: _modDef20643 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AppMagnifierSpotIllustration.native.tsx");

export function AppMagnifierSpotIllustration(width) {
  width = width.width;
  const height = width.height;
  let num = width.scale;
  ({ accessible, accessibilityLabel, resizeMode } = width);
  if (num === undefined) {
    num = 1;
  }
  items = [width, height, num];
  const memo = noop.useMemo(() => {
    const size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 162 };
    return assetHelpers.getAssetSizeStyle(size);
  }, items);
  obj = { fadeDuration: 0, source: null, style: null, accessible: null, accessibilityLabel: null, resizeMode: null };
  const tmp2 = height(num[6]);
  obj.source = width(num[5]).getAssetSource(obj);
  obj.style = memo;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  const obj2 = width(num[5]);
  obj.resizeMode = width(num[5]).getAssetResizeMode(resizeMode);
  return <tmp2 fadeDuration={0} source={null} style={null} accessible={null} accessibilityLabel={null} resizeMode={null} />;
}