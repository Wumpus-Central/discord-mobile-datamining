// discord_app/modules/age_gate/native/components/NsfwGateChat.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import assetHelpers from "../../../../design/components/mana-assets/native/assetHelpers.native.tsx";
import _modDef11675 from "../../../../../discord_assets/assets/images/native/age_gate/nsfw_gate_unavailable-2x.png.js";
import _modDef11676 from "../../../../../discord_assets/assets/images/native/age_gate/nsfw_gate_unavailable-3x.png.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ View: c3, StyleSheet } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty, Fragment: closure_6 } = jsxProd);
let obj = { 1: null, 2: { uri: _modDef11675 }, 3: null };
let obj2 = { uri: _modDef11675 };
obj[2] = { uri: _modDef11675 };
let obj3 = { uri: _modDef11675 };
obj[3] = { uri: _modDef11676 };
const createStyles = fn(5244);
let obj6 = { container: null, border: null, image: null, description: null };
let obj4 = { uri: _modDef11676 };
obj6.container = {
  flex: 1,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  alignItems: "center",
  justifyContent: "center",
};
const obj7 = {
  flex: 1,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  alignItems: "center",
  justifyContent: "center",
};
obj6.border = { height: StyleSheet.hairlineWidth, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj6.image = { width: 274.5, height: 110 };
obj6.description = { marginTop: 16, textAlign: "center" };
let closure_8 = createStyles.createStyles(obj6);
const size = fn(2);
const result = size.fileFinishedImporting("modules/age_gate/native/components/NsfwGateChat.tsx");

export default function NsfwGateChat() {
  const tmp = closure_8();
  obj = { children: null };
  items = [React4(React3, { style: tmp.border })];
  const obj3 = { style: tmp.container, children: null };
  const obj4 = { source: null, style: null };
  const obj2 = { style: tmp.border };
  const tmp2 = FastImageDefault;
  obj4.source = assetHelpers.getAssetSource(obj);
  obj4.style = tmp.image;
  const items1 = [React4(tmp2, obj4)];
  const obj6 = { style: tmp.description, variant: "body-md/medium", color: "text-muted", children: null };
  const intl = util.intl;
  obj6.children = intl.string(util.t.W4Qyxr);
  items1[1] = React4(Text_Text.Text, obj6);
  obj3.children = items1;
  items[1] = hasOwnProperty(React3, obj3);
  obj.children = items;
  return hasOwnProperty(timestampProducer, obj);
}
