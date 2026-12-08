// discord_app/modules/user_settings/premium/native/PremiumFeaturesEmojisImage.tsx
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import assetHelpers from "../../../../design/components/mana-assets/native/assetHelpers.native.tsx";
import _modDef14035 from "../../../../../discord_assets/assets/images/native/premium/illustrations/img_tier_0_marketing_emojis-2x.png.js";
import _modDef14036 from "../../../../../discord_assets/assets/images/native/premium/illustrations/img_tier_0_marketing_emojis-3x.png.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14035 }, 3: null };
const obj2 = { uri: _modDef14035 };
obj[2] = { uri: _modDef14035 };
const obj3 = { uri: _modDef14035 };
obj[3] = { uri: _modDef14036 };
let closure_5 = { width: 314, height: 195 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesEmojisImage.tsx");

export function PremiumFeaturesEmojisImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}
