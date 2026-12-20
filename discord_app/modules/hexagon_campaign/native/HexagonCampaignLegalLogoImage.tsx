// === Module 17769: HexagonCampaignLegalLogoImage ===

// Module 17769 (HexagonCampaignLegalLogoImage)
import FastImageDefault from "FastImage" /* 6023 */;
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef17770 from "module_17770" /* 17770 */;
import _modDef17771 from "module_17771" /* 17771 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17770 }, 3: null };
const obj2 = { uri: _modDef17770 };
obj[2] = { uri: _modDef17770 };
const obj3 = { uri: _modDef17770 };
obj[3] = { uri: _modDef17771 };
let closure_5 = { width: 32, height: 32 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/HexagonCampaignLegalLogoImage.tsx");

export function HexagonCampaignLegalLogoImage(arg0) {
  ({ accessible, resizeMode, style } = arg0);
  obj = { accessible, fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp accessible={accessible} fadeDuration={0} source={null} style={null} resizeMode={null} />;
}