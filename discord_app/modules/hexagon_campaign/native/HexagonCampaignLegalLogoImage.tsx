// === Module 18006: HexagonCampaignLegalLogoImage ===

// Module 18006 (HexagonCampaignLegalLogoImage)
import FastImageDefault from "FastImage" /* 6122 */;
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef18007 from "module_18007" /* 18007 */;
import _modDef18008 from "module_18008" /* 18008 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef18007 }, 3: null };
const obj2 = { uri: _modDef18007 };
obj[2] = { uri: _modDef18007 };
const obj3 = { uri: _modDef18007 };
obj[3] = { uri: _modDef18008 };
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