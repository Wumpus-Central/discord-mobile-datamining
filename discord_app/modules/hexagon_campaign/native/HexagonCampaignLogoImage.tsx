// === Module 17006: HexagonCampaignLogoImage ===

// Module 17006 (HexagonCampaignLogoImage)
import FastImageDefault from "FastImage" /* 5903 */;
import assetHelpers from "assetHelpers" /* 6899 */;
import _modDef17007 from "module_17007" /* 17007 */;
import _modDef17008 from "module_17008" /* 17008 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17007 }, 3: null };
const obj2 = { uri: _modDef17007 };
obj[2] = { uri: _modDef17007 };
const obj3 = { uri: _modDef17007 };
obj[3] = { uri: _modDef17008 };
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