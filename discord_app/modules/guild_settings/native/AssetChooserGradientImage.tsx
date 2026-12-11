// discord_app/modules/guild_settings/native/AssetChooserGradientImage.tsx
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import assetHelpers from "../../../design/components/mana-assets/native/assetHelpers.native.tsx";
import _modDef20537 from "../../../../discord_assets/assets/images/native/guild_settings/overview/asset_gradient-2x.png.js";
import _modDef20538 from "../../../../discord_assets/assets/images/native/guild_settings/overview/asset_gradient-3x.png.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20537 }, 3: null };
const obj2 = { uri: _modDef20537 };
obj[2] = { uri: _modDef20537 };
const obj3 = { uri: _modDef20537 };
obj[3] = { uri: _modDef20538 };
let closure_5 = { width: 343, height: 193 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/native/AssetChooserGradientImage.tsx");

export function AssetChooserGradientImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}
