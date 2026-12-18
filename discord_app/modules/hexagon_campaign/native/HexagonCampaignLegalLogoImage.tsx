// === Module 17709: HexagonCampaignLegalLogoImage ===

// Module 17709 (HexagonCampaignLegalLogoImage)
import FastImageDefault from "FastImage" /* 6051 */;
import assetHelpers from "assetHelpers" /* 7052 */;
import _modDef17710 from "module_17710" /* 17710 */;
import _modDef17711 from "module_17711" /* 17711 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17710 }, 3: null };
const obj2 = { uri: _modDef17710 };
obj[2] = { uri: _modDef17710 };
const obj3 = { uri: _modDef17710 };
obj[3] = { uri: _modDef17711 };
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