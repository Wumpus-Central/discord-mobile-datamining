// === Module 19974: WebhookEmptyIllustration ===

// Module 19974 (WebhookEmptyIllustration)
import noop from "module_19" /* 19 */;
import "module_19975";
import "module_19976";
import "module_19977";
import "module_19978";
import "module_19979";
import metadata from "module_19980" /* 19980 */;

const jsx = fn(21).jsx;
let obj = { dark: null, darker: null, light: null };
obj.dark = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7027).getAssetSource(obj2);
};
obj.darker = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7027).getAssetSource(obj2);
};
obj.light = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7027).getAssetSource(obj2);
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/integration_settings/native/WebhookEmptyIllustration.tsx");

export function WebhookEmptyIllustration(arg0) {
  obj = metadata(5370);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(6027);
  obj2.source = metadata(9323).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 292;
  obj2.height = 182;
  return <tmp />;
}