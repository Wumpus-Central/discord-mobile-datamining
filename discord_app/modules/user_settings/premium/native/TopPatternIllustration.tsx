// === Module 14345: TopPatternIllustration ===

// Module 14345 (TopPatternIllustration)
import noop from "module_19" /* 19 */;
import "module_14346";
import "module_14347";
import "module_14348";
import "module_14349";
import "module_14350";
import metadata from "module_14351" /* 14351 */;

const jsx = fn(21).jsx;
let obj = { dark: null, darker: null, light: null };
obj.dark = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7052).getAssetSource(obj2);
};
obj.darker = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7052).getAssetSource(obj2);
};
obj.light = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7052).getAssetSource(obj2);
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/TopPatternIllustration.tsx");

export function TopPatternIllustration(arg0) {
  obj = metadata(5360);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(6051);
  obj2.source = metadata(9349).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 375;
  obj2.height = 301;
  return <tmp />;
}