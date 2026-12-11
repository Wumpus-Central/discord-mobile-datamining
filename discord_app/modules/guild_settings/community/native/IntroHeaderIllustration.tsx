// === Module 20731: IntroHeaderIllustration ===

// Module 20731 (IntroHeaderIllustration)
import noop from "module_19" /* 19 */;
import "module_20732";
import "module_20733";
import "module_20734";
import "module_20735";
import "module_20736";
import metadata from "module_20737" /* 20737 */;

const ThemeTypes = fn(1071).ThemeTypes;
const jsx = fn(21).jsx;
let obj = { dark: null, darker: null, light: null };
obj.dark = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(6951).getAssetSource(obj2);
};
obj.darker = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(6951).getAssetSource(obj2);
};
obj.light = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(6951).getAssetSource(obj2);
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/community/native/IntroHeaderIllustration.tsx");

export function IntroHeaderIllustration(arg0) {
  obj = metadata(5298);
  const theme = obj.useThemeContext().theme;
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp3 = theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX;
  const tmp5 = metadata(5955);
  obj2.source = metadata(9228).getIllustrationSource(theme, obj);
  obj2.width = 375;
  let num = 212;
  if (tmp3) {
    num = 180;
  }
  obj2.height = num;
  return <tmp5 />;
}