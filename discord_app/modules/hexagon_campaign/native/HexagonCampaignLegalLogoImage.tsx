// === Module 17591: HexagonCampaignLegalLogoImage ===

// Module 17591 (HexagonCampaignLegalLogoImage)
import FastImageDefault from "FastImage" /* 6042 */;
import assetHelpers from "assetHelpers" /* 7042 */;
import _modDef17592 from "module_17592" /* 17592 */;
import _modDef17593 from "module_17593" /* 17593 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17592 }, 3: null };
const obj2 = { uri: _modDef17592 };
obj[2] = { uri: _modDef17592 };
const obj3 = { uri: _modDef17592 };
obj[3] = { uri: _modDef17593 };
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