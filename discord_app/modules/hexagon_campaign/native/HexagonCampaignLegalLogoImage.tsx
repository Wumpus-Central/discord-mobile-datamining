// === Module 18020: HexagonCampaignLegalLogoImage ===

// Module 18020 (HexagonCampaignLegalLogoImage)
import FastImageDefault from "FastImage" /* 6122 */;
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef18021 from "module_18021" /* 18021 */;
import _modDef18022 from "module_18022" /* 18022 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef18021 }, 3: null };
const obj2 = { uri: _modDef18021 };
obj[2] = { uri: _modDef18021 };
const obj3 = { uri: _modDef18021 };
obj[3] = { uri: _modDef18022 };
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