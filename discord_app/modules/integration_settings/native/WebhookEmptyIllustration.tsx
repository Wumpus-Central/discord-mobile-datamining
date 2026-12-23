// === Module 20173: WebhookEmptyIllustration ===

// Module 20173 (WebhookEmptyIllustration)
import noop from "module_19" /* 19 */;
import "module_20174";
import "module_20175";
import "module_20176";
import "module_20177";
import "module_20178";
import metadata from "module_20179" /* 20179 */;

const jsx = fn(21).jsx;
let obj = { dark: null, darker: null, light: null };
obj.dark = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7120).getAssetSource(obj2);
};
obj.darker = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7120).getAssetSource(obj2);
};
obj.light = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7120).getAssetSource(obj2);
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/integration_settings/native/WebhookEmptyIllustration.tsx");

export function WebhookEmptyIllustration(arg0) {
  obj = metadata(5429);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(6119);
  obj2.source = metadata(9435).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 292;
  obj2.height = 182;
  return <tmp />;
}