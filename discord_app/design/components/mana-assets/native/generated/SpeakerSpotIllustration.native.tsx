// === Module 20359: SpeakerSpotIllustration ===

// Module 20359 (SpeakerSpotIllustration)
import assetHelpers from "assetHelpers" /* 7021 */;
import _modDef20360 from "module_20360" /* 20360 */;
import _modDef20361 from "module_20361" /* 20361 */;
import _modDef20362 from "module_20362" /* 20362 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20360 }, 3: null };
let obj2 = { uri: _modDef20360 };
obj[2] = { uri: _modDef20361 };
const obj3 = { uri: _modDef20361 };
obj[3] = { uri: _modDef20362 };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SpeakerSpotIllustration.native.tsx");

export function SpeakerSpotIllustration(width) {
  width = width.width;
  const height = width.height;
  let num = width.scale;
  ({ accessible, accessibilityLabel, resizeMode } = width);
  if (num === undefined) {
    num = 1;
  }
  items = [width, height, num];
  const memo = noop.useMemo(() => {
    const size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 192 };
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