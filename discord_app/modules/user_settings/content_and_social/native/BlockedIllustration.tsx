// === Module 17299: BlockedIllustration ===

// Module 17299 (BlockedIllustration)
import noop from "module_19" /* 19 */;
import "module_17300";
import "module_17301";
import "module_17302";
import "module_17303";
import "module_17304";
import metadata from "module_17305" /* 17305 */;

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
const result = size.fileFinishedImporting("modules/user_settings/content_and_social/native/BlockedIllustration.tsx");

export function BlockedIllustration(arg0) {
  obj = metadata(5431);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(6121);
  obj2.source = metadata(9437).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 433;
  obj2.height = 231.5;
  return <tmp />;
}