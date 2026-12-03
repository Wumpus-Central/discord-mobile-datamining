// === Module 16858: HexagonCampaignLogoImage ===

// Module 16858 (HexagonCampaignLogoImage)
import FastImageDefault from "FastImage" /* 5866 */;
import assetHelpers from "assetHelpers" /* 6859 */;
import _modDef16859 from "module_16859" /* 16859 */;
import _modDef16860 from "module_16860" /* 16860 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef16859 }, 3: null };
const obj2 = { uri: _modDef16859 };
obj[2] = { uri: _modDef16859 };
const obj3 = { uri: _modDef16859 };
obj[3] = { uri: _modDef16860 };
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