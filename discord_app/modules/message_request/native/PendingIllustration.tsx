// discord_app/modules/message_request/native/PendingIllustration.tsx
import noop from "../../../../_runtime/metro/00019__.js";
import "module_20220";
import "module_20221";
import "module_20222";
import "module_20223";
import "module_20224";
import metadata from "../../../../discord_assets/assets/images/native/illustrations/pending_light-3x.png.js";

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
const result = size.fileFinishedImporting("modules/message_request/native/PendingIllustration.tsx");

export function PendingIllustration(arg0) {
  obj = metadata(5429);
  const obj2 = {};
  const merged = Object.assign(arg0);
  const tmp = metadata(6119);
  obj2.source = metadata(9435).getIllustrationSource(obj.useThemeContext().theme, obj);
  obj2.width = 414.5;
  obj2.height = 200;
  return <tmp />;
}
