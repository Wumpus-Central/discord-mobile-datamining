// === Module 16801: HexagonCampaignLogoImage ===

// Module 16801 (HexagonCampaignLogoImage)
import FastImageDefault from "FastImage" /* 5864 */;
import assetHelpers from "assetHelpers" /* 6856 */;
import _modDef16802 from "module_16802" /* 16802 */;
import _modDef16803 from "module_16803" /* 16803 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef16802 }, 3: null };
const obj2 = { uri: _modDef16802 };
obj[2] = { uri: _modDef16802 };
const obj3 = { uri: _modDef16802 };
obj[3] = { uri: _modDef16803 };
let closure_5 = { width: 88, height: 88 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/HexagonCampaignLogoImage.tsx");

export function HexagonCampaignLogoImage(arg0) {
  ({ accessible, resizeMode, style } = arg0);
  obj = { accessible, fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp accessible={accessible} fadeDuration={0} source={null} style={null} resizeMode={null} />;
}