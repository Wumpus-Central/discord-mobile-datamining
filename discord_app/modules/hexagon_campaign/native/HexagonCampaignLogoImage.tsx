// === Module 17069: HexagonCampaignLogoImage ===

// Module 17069 (HexagonCampaignLogoImage)
import FastImageDefault from "FastImage" /* 5907 */;
import assetHelpers from "assetHelpers" /* 6903 */;
import _modDef17070 from "module_17070" /* 17070 */;
import _modDef17071 from "module_17071" /* 17071 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17070 }, 3: null };
const obj2 = { uri: _modDef17070 };
obj[2] = { uri: _modDef17070 };
const obj3 = { uri: _modDef17070 };
obj[3] = { uri: _modDef17071 };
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