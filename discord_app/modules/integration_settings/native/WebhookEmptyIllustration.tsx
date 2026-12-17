// === Module 20005: WebhookEmptyIllustration ===

// Module 20005 (WebhookEmptyIllustration)
import noop from "module_19" /* 19 */;
import "module_20006";
import "module_20007";
import "module_20008";
import "module_20009";
import "module_20010";
import metadata from "module_20011" /* 20011 */;

const jsx = fn(21).jsx;
let obj = { dark: null, darker: null, light: null };
obj.dark = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7042).getAssetSource(obj2);
};
obj.darker = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7042).getAssetSource(obj2);
};
obj.light = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7042).getAssetSource(obj2);
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/integration_settings/native/WebhookEmptyIllustration.tsx");

export function WebhookEmptyIllustration(arg0) {
  obj = metadata(5375);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(6042);
  obj2.source = metadata(9333).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 292;
  obj2.height = 182;
  return <tmp />;
}