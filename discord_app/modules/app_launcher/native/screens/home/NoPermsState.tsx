// === Module 13576: NoPermsState ===

// Module 13576 (NoPermsState)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import shared from "shared" /* 5405 */;
import Text_Text from "Text/Text" /* 5925 */;
import FastImageDefault from "FastImage" /* 6121 */;
import useThemeDefault from "useTheme" /* 6214 */;
import AppLauncherTypes from "AppLauncherTypes" /* 11205 */;
import AppLauncherNativeUtils from "AppLauncherNativeUtils" /* 13512 */;
import noop from "module_19" /* 19 */;
import "module_13577";
import metadata_mod from "module_13578" /* 13578 */;
import "module_13579";
import metadata_mod from "module_13580" /* 13580 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
let metadata = metadata_mod;
let assetHelpers = fn(7122);
let obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj2[3] = { uri: metadata };
const assetSource = assetHelpers.getAssetSource(obj2);
let metadata = metadata_mod;
assetHelpers = fn(7122);
let obj4 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj4[3] = { uri: metadata };
const assetSource2 = assetHelpers.getAssetSource(obj4);
const createStyles = fn(5398);
const obj6 = { container: { paddingVertical: 16, paddingHorizontal: 24, gap: 12, backgroundColor: nativeDefault.colors.BACKGROUND_APP_LAUNCHER_CARD_DEFAULT, borderRadius: nativeDefault.radii.lg, alignItems: "center", justifyContent: "flex-start", display: "flex", flexDirection: "row" }, textContainer: { flexShrink: 1 }, image: { width: 64, height: 64 } };
let closure_8 = createStyles.createStyles(obj6);
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_launcher/native/screens/home/NoPermsState.tsx");

export default function EmptyState() {
  const tmp = closure_8();
  const tmp5 = shared.isThemeLight(useThemeDefault()) ? closure_7 : closure_6;
  const logAppLauncherEmptyStateView = AppLauncherNativeUtils.useLogAppLauncherEmptyStateView(AppLauncherTypes.AppLauncherEmptyStateType.HOME_NO_PERMISSIONS);
  const obj2 = { style: tmp.container, children: null };
  items = [React4(FastImageDefault, { style: tmp.image, resizeMode: "contain", source: tmp5 }), ];
  const obj4 = { style: tmp.textContainer, variant: "body-sm/medium", color: "text-muted", children: null };
  const intl = util.intl;
  obj4.children = intl.string(util.t.uDnXXj);
  items[1] = React4(Text_Text.Text, obj4);
  obj2.children = items;
  return hasOwnProperty(View, obj2);
};