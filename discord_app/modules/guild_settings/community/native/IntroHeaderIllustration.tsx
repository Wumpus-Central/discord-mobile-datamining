// discord_app/modules/guild_settings/community/native/IntroHeaderIllustration.tsx
import noop from "../../../../../_runtime/metro/00019__.js";
import "module_21046";
import "module_21047";
import "module_21048";
import "module_21049";
import "module_21050";
import metadata from "../../../../../discord_assets/assets/images/native/illustrations/intro_header_light-3x.png.js";

const ThemeTypes = fn(1071).ThemeTypes;
const jsx = fn(21).jsx;
let obj = { dark: null, darker: null, light: null };
obj.dark = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7024).getAssetSource(obj2);
};
obj.darker = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7024).getAssetSource(obj2);
};
obj.light = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7024).getAssetSource(obj2);
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/community/native/IntroHeaderIllustration.tsx");

export function IntroHeaderIllustration(arg0) {
  obj = metadata(5332);
  const theme = obj.useThemeContext().theme;
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp3 = theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX;
  const tmp5 = metadata(6023);
  obj2.source = metadata(9321).getIllustrationSource(theme, obj);
  obj2.width = 375;
  let num = 212;
  if (tmp3) {
    num = 180;
  }
  obj2.height = num;
  return <tmp5 />;
}
