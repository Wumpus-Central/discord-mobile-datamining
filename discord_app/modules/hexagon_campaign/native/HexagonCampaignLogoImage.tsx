// discord_app/modules/hexagon_campaign/native/HexagonCampaignLogoImage.tsx
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import assetHelpers from "../../../design/components/mana-assets/native/assetHelpers.native.tsx";
import _modDef17056 from "../../../../discord_assets/assets/quests/hexagon_campaign/hexagon_campaign_logo-2x.png.js";
import _modDef17057 from "../../../../discord_assets/assets/quests/hexagon_campaign/hexagon_campaign_logo-3x.png.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17056 }, 3: null };
const obj2 = { uri: _modDef17056 };
obj[2] = { uri: _modDef17056 };
const obj3 = { uri: _modDef17056 };
obj[3] = { uri: _modDef17057 };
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
