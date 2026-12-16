// === Module 17552: HexagonCampaignLegalLogoImage ===

// Module 17552 (HexagonCampaignLegalLogoImage)
import FastImageDefault from "FastImage" /* 6027 */;
import assetHelpers from "assetHelpers" /* 7027 */;
import _modDef17553 from "module_17553" /* 17553 */;
import _modDef17554 from "module_17554" /* 17554 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17553 }, 3: null };
const obj2 = { uri: _modDef17553 };
obj[2] = { uri: _modDef17553 };
const obj3 = { uri: _modDef17553 };
obj[3] = { uri: _modDef17554 };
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