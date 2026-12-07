// discord_app/modules/hexagon_campaign/native/HexagonCampaignLegalLogoImage.tsx
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import assetHelpers from "../../../design/components/mana-assets/native/assetHelpers.native.tsx";
import _modDef17050 from "../../../../discord_assets/assets/quests/hexagon_campaign/hexagon_campaign_legal_logo-2x.png.js";
import _modDef17051 from "../../../../discord_assets/assets/quests/hexagon_campaign/hexagon_campaign_legal_logo-3x.png.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17050 }, 3: null };
const obj2 = { uri: _modDef17050 };
obj[2] = { uri: _modDef17050 };
const obj3 = { uri: _modDef17050 };
obj[3] = { uri: _modDef17051 };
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
