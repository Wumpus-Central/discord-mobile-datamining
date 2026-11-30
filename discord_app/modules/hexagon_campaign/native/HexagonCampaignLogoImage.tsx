// === Module 16635: HexagonCampaignLogoImage ===

// Module 16635 (HexagonCampaignLogoImage)
import FastImageDefault from "FastImage" /* 5731 */;
import assetHelpers from "assetHelpers" /* 7262 */;
import _modDef16636 from "module_16636" /* 16636 */;
import _modDef16637 from "module_16637" /* 16637 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef16636 }, 3: null };
const obj2 = { uri: _modDef16636 };
obj[2] = { uri: _modDef16636 };
const obj3 = { uri: _modDef16636 };
obj[3] = { uri: _modDef16637 };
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