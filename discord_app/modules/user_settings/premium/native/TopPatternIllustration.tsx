// === Module 14674: TopPatternIllustration ===

// Module 14674 (TopPatternIllustration)
import noop from "module_19" /* 19 */;
import "module_14675";
import "module_14676";
import "module_14677";
import "module_14678";
import "module_14679";
import metadata from "module_14680" /* 14680 */;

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
const result = size.fileFinishedImporting("modules/user_settings/premium/native/TopPatternIllustration.tsx");

export function TopPatternIllustration(arg0) {
  obj = metadata(5431);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(6122);
  obj2.source = metadata(9439).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 375;
  obj2.height = 301;
  return <tmp />;
}