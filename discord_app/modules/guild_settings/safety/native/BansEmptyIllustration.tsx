// === Module 20979: BansEmptyIllustration ===

// Module 20979 (BansEmptyIllustration)
import noop from "module_19" /* 19 */;
import "module_20980";
import "module_20981";
import "module_20982";
import "module_20983";
import "module_20984";
import metadata from "module_20985" /* 20985 */;

const ThemeTypes = fn(1071).ThemeTypes;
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
const result = size.fileFinishedImporting("modules/guild_settings/safety/native/BansEmptyIllustration.tsx");

export function BansEmptyIllustration(arg0) {
  obj = metadata(5370);
  const theme = obj.useThemeContext().theme;
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp5 = metadata(6027);
  obj2.source = metadata(9323).getIllustrationSource(theme, obj);
  let num = 250;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num = 256;
  }
  obj2.width = num;
  let num2 = 200;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num2 = 212;
  }
  obj2.height = num2;
  return <tmp5 />;
}