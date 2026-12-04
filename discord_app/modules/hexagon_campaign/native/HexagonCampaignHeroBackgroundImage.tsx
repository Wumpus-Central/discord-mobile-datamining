// === Module 16923: HexagonCampaignHeroBackgroundImage ===

// Module 16923 (HexagonCampaignHeroBackgroundImage)
import FastImageDefault from "FastImage" /* 5930 */;
import assetHelpers from "assetHelpers" /* 6926 */;
import _modDef16924 from "module_16924" /* 16924 */;
import _modDef16925 from "module_16925" /* 16925 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef16924 }, 3: null };
const obj2 = { uri: _modDef16924 };
obj[2] = { uri: _modDef16924 };
const obj3 = { uri: _modDef16924 };
obj[3] = { uri: _modDef16925 };
let closure_5 = { width: 448, height: 448 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/HexagonCampaignHeroBackgroundImage.tsx");

export function HexagonCampaignHeroBackgroundImage(arg0) {
  ({ accessible, resizeMode, style } = arg0);
  obj = { accessible, fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp accessible={accessible} fadeDuration={0} source={null} style={null} resizeMode={null} />;
}