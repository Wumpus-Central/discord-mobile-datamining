// === Module 20264: WebhookEmptyIllustration ===

// Module 20264 (WebhookEmptyIllustration)
import noop from "module_19" /* 19 */;
import "module_20265";
import "module_20266";
import "module_20267";
import "module_20268";
import "module_20269";
import metadata from "module_20270" /* 20270 */;

const jsx = fn(21).jsx;
let obj = { dark: null, darker: null, light: null };
obj.dark = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7123).getAssetSource(obj2);
};
obj.darker = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7123).getAssetSource(obj2);
};
obj.light = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7123).getAssetSource(obj2);
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/integration_settings/native/WebhookEmptyIllustration.tsx");

export function WebhookEmptyIllustration(arg0) {
  obj = metadata(5431);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(6122);
  obj2.source = metadata(9441).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 292;
  obj2.height = 182;
  return <tmp />;
}