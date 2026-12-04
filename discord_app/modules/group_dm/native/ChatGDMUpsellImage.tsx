// discord_app/modules/group_dm/native/ChatGDMUpsellImage.tsx
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import assetHelpers from "../../../design/components/mana-assets/native/assetHelpers.native.tsx";
import _modDef11985 from "../../../../discord_assets/assets/images/native/img_group_dm_illustration-2x.png.js";
import _modDef11986 from "../../../../discord_assets/assets/images/native/img_group_dm_illustration-3x.png.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef11985 }, 3: null };
const obj2 = { uri: _modDef11985 };
obj[2] = { uri: _modDef11985 };
const obj3 = { uri: _modDef11985 };
obj[3] = { uri: _modDef11986 };
let closure_5 = { width: 275, height: 150 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/group_dm/native/ChatGDMUpsellImage.tsx");

export function ChatGDMUpsellImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}
