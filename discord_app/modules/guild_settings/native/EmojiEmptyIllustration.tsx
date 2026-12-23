// === Module 20977: EmojiEmptyIllustration ===

// Module 20977 (EmojiEmptyIllustration)
import noop from "module_19" /* 19 */;
import "module_20978";
import "module_20979";
import "module_20980";
import "module_20981";
import "module_20982";
import metadata from "module_20983" /* 20983 */;

const ThemeTypes = fn(1071).ThemeTypes;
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
const result = size.fileFinishedImporting("modules/guild_settings/native/EmojiEmptyIllustration.tsx");

export function EmojiEmptyIllustration(arg0) {
  obj = metadata(5429);
  const theme = obj.useThemeContext().theme;
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp5 = metadata(6119);
  obj2.source = metadata(9435).getIllustrationSource(theme, obj);
  let num = 181;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num = 272;
  }
  obj2.width = num;
  let num2 = 141;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num2 = 212;
  }
  obj2.height = num2;
  return <tmp5 />;
}