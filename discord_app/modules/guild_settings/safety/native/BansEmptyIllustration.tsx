// discord_app/modules/guild_settings/safety/native/BansEmptyIllustration.tsx
import noop from "../../../../../_runtime/metro/00019__.js";
import "module_21070";
import "module_21071";
import "module_21072";
import "module_21073";
import "module_21074";
import metadata from "../../../../../discord_assets/assets/images/native/illustrations/img_bans_empty_light-3x.png.js";

const ThemeTypes = fn(1071).ThemeTypes;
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
const result = size.fileFinishedImporting("modules/guild_settings/safety/native/BansEmptyIllustration.tsx");

export function BansEmptyIllustration(arg0) {
  obj = metadata(5360);
  const theme = obj.useThemeContext().theme;
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp5 = metadata(6051);
  obj2.source = metadata(9349).getIllustrationSource(theme, obj);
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
