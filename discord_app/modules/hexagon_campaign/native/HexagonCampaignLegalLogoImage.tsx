// === Module 17397: HexagonCampaignLegalLogoImage ===

// Module 17397 (HexagonCampaignLegalLogoImage)
import FastImageDefault from "FastImage" /* 5955 */;
import assetHelpers from "assetHelpers" /* 6951 */;
import _modDef17398 from "module_17398" /* 17398 */;
import _modDef17399 from "module_17399" /* 17399 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17398 }, 3: null };
const obj2 = { uri: _modDef17398 };
obj[2] = { uri: _modDef17398 };
const obj3 = { uri: _modDef17398 };
obj[3] = { uri: _modDef17399 };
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