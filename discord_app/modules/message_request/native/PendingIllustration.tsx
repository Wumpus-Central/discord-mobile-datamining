// === Module 19868: PendingIllustration ===

// Module 19868 (PendingIllustration)
import noop from "module_19" /* 19 */;
import "module_19869";
import "module_19870";
import "module_19871";
import "module_19872";
import "module_19873";
import metadata from "module_19874" /* 19874 */;

const jsx = fn(21).jsx;
let obj = { dark: null, darker: null, light: null };
obj.dark = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(6957).getAssetSource(obj2);
};
obj.darker = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(6957).getAssetSource(obj2);
};
obj.light = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(6957).getAssetSource(obj2);
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/message_request/native/PendingIllustration.tsx");

export function PendingIllustration(arg0) {
  obj = metadata(5304);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(5958);
  obj2.source = metadata(9244).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 414.5;
  obj2.height = 200;
  return <tmp />;
}