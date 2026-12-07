// discord_app/modules/user_settings/premium/native/PremiumFeaturesUploadsImage.tsx
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import assetHelpers from "../../../../design/components/mana-assets/native/assetHelpers.native.tsx";
import _modDef14030 from "../../../../../discord_assets/assets/images/native/premium/illustrations/img_marketing_uploads_light_border-2x.png.js";
import _modDef14031 from "../../../../../discord_assets/assets/images/native/premium/illustrations/img_marketing_uploads_light_border-3x.png.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14030 }, 3: null };
const obj2 = { uri: _modDef14030 };
obj[2] = { uri: _modDef14030 };
const obj3 = { uri: _modDef14030 };
obj[3] = { uri: _modDef14031 };
let closure_5 = { width: 250, height: 175 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesUploadsImage.tsx");

export function PremiumFeaturesUploadsImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}
