// discord_app/modules/user_settings/premium/native/TopPatternIllustration.tsx
import noop from "../../../../../_runtime/metro/00019__.js";
import "module_14416";
import "module_14417";
import "module_14418";
import "module_14419";
import "module_14420";
import metadata from "../../../../../discord_assets/assets/images/native/illustrations/img_top_pattern_light-3x.png.js";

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
const result = size.fileFinishedImporting("modules/user_settings/premium/native/TopPatternIllustration.tsx");

export function TopPatternIllustration(arg0) {
  obj = metadata(5332);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(6023);
  obj2.source = metadata(9321).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 375;
  obj2.height = 301;
  return <tmp />;
}
