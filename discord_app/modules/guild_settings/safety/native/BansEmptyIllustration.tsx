// discord_app/modules/guild_settings/safety/native/BansEmptyIllustration.tsx
import noop from "../../../../../_runtime/metro/00019__.js";
import "module_20947";
import "module_20948";
import "module_20949";
import "module_20950";
import "module_20951";
import metadata from "../../../../../discord_assets/assets/images/native/illustrations/img_bans_empty_light-3x.png.js";

const ThemeTypes = fn(1071).ThemeTypes;
const jsx = fn(21).jsx;
let obj = { dark: null, darker: null, light: null };
obj.dark = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7021).getAssetSource(obj2);
};
obj.darker = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7021).getAssetSource(obj2);
};
obj.light = () => {
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: metadata };
  return metadata(7021).getAssetSource(obj2);
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/safety/native/BansEmptyIllustration.tsx");

export function BansEmptyIllustration(arg0) {
  obj = metadata(5367);
  const theme = obj.useThemeContext().theme;
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp5 = metadata(6022);
  obj2.source = metadata(9315).getIllustrationSource(theme, obj);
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
