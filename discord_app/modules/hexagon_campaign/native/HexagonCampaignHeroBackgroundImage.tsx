// === Module 17003: HexagonCampaignHeroBackgroundImage ===

// Module 17003 (HexagonCampaignHeroBackgroundImage)
import FastImageDefault from "FastImage" /* 5903 */;
import assetHelpers from "assetHelpers" /* 6899 */;
import _modDef17004 from "module_17004" /* 17004 */;
import _modDef17005 from "module_17005" /* 17005 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17004 }, 3: null };
const obj2 = { uri: _modDef17004 };
obj[2] = { uri: _modDef17004 };
const obj3 = { uri: _modDef17004 };
obj[3] = { uri: _modDef17005 };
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