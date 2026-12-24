// === Module 17903: HexagonCampaignLegalLogoImage ===

// Module 17903 (HexagonCampaignLegalLogoImage)
import FastImageDefault from "FastImage" /* 6121 */;
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef17904 from "module_17904" /* 17904 */;
import _modDef17905 from "module_17905" /* 17905 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17904 }, 3: null };
const obj2 = { uri: _modDef17904 };
obj[2] = { uri: _modDef17904 };
const obj3 = { uri: _modDef17904 };
obj[3] = { uri: _modDef17905 };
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