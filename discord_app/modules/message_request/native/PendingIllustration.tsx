// === Module 20221: PendingIllustration ===

// Module 20221 (PendingIllustration)
import noop from "module_19" /* 19 */;
import "module_20222";
import "module_20223";
import "module_20224";
import "module_20225";
import "module_20226";
import metadata from "module_20227" /* 20227 */;

const jsx = fn(21).jsx;
let obj = { dark: null, darker: null, light: null };
obj.dark = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7122).getAssetSource(obj2);
};
obj.darker = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7122).getAssetSource(obj2);
};
obj.light = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7122).getAssetSource(obj2);
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/message_request/native/PendingIllustration.tsx");

export function PendingIllustration(arg0) {
  obj = metadata(5431);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(6121);
  obj2.source = metadata(9437).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 414.5;
  obj2.height = 200;
  return <tmp />;
}