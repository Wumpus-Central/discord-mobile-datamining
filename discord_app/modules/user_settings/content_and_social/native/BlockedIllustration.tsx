// discord_app/modules/user_settings/content_and_social/native/BlockedIllustration.tsx
import noop from "../../../../../_runtime/metro/00019__.js";
import "module_16961";
import "module_16962";
import "module_16963";
import "module_16964";
import "module_16965";
import metadata from "../../../../../discord_assets/assets/images/native/illustrations/blocked_light-3x.png.js";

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
const result = size.fileFinishedImporting("modules/user_settings/content_and_social/native/BlockedIllustration.tsx");

export function BlockedIllustration(arg0) {
  obj = metadata(5370);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(6027);
  obj2.source = metadata(9323).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 433;
  obj2.height = 231.5;
  return <tmp />;
}
