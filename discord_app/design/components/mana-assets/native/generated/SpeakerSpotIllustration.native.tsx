// === Module 19988: SpeakerSpotIllustration ===

// Module 19988 (SpeakerSpotIllustration)
import assetHelpers from "assetHelpers" /* 6899 */;
import _modDef19989 from "module_19989" /* 19989 */;
import _modDef19990 from "module_19990" /* 19990 */;
import _modDef19991 from "module_19991" /* 19991 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef19989 }, 3: null };
let obj2 = { uri: _modDef19989 };
obj[2] = { uri: _modDef19990 };
const obj3 = { uri: _modDef19990 };
obj[3] = { uri: _modDef19991 };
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