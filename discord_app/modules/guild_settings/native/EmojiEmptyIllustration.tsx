// === Module 20996: EmojiEmptyIllustration ===

// Module 20996 (EmojiEmptyIllustration)
import noop from "module_19" /* 19 */;
import "module_20997";
import "module_20998";
import "module_20999";
import "module_21000";
import "module_21001";
import metadata from "module_21002" /* 21002 */;

const ThemeTypes = fn(1071).ThemeTypes;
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
const result = size.fileFinishedImporting("modules/guild_settings/native/EmojiEmptyIllustration.tsx");

export function EmojiEmptyIllustration(arg0) {
  obj = metadata(5431);
  const theme = obj.useThemeContext().theme;
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp5 = metadata(6121);
  obj2.source = metadata(9440).getIllustrationSource(theme, obj);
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