// discord_app/modules/app_launcher/native/screens/home/NoPermsState.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import shared from "../../../../../design/shared.tsx";
import Text_Text from "../../../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../../../components_native/common/FastImage.tsx";
import useThemeDefault from "../../../../../hooks/useTheme.tsx";
import AppLauncherTypes from "../../../AppLauncherTypes.tsx";
import AppLauncherNativeUtils from "../../AppLauncherNativeUtils.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import "module_13577";
import metadata_mod from "../../../../../../discord_assets/assets/images/native/app_launcher/app_dock_no_permissions_dark-3x.png.js";
import "module_13579";
import metadata_mod from "../../../../../../discord_assets/assets/images/native/app_launcher/app_dock_no_permissions_light-3x.png.js";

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
const obj6 = {
  container: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 12,
    backgroundColor: nativeDefault.colors.BACKGROUND_APP_LAUNCHER_CARD_DEFAULT,
    borderRadius: nativeDefault.radii.lg,
    alignItems: "center",
    justifyContent: "flex-start",
    display: "flex",
    flexDirection: "row",
  },
  textContainer: { flexShrink: 1 },
  image: { width: 64, height: 64 },
};
let closure_8 = createStyles.createStyles(obj6);
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_launcher/native/screens/home/NoPermsState.tsx");

export default function EmptyState() {
  const tmp = closure_8();
  const tmp5 = shared.isThemeLight(useThemeDefault()) ? closure_7 : closure_6;
  const logAppLauncherEmptyStateView = AppLauncherNativeUtils.useLogAppLauncherEmptyStateView(
    AppLauncherTypes.AppLauncherEmptyStateType.HOME_NO_PERMISSIONS,
  );
  const obj2 = { style: tmp.container, children: null };
  items = [React4(FastImageDefault, { style: tmp.image, resizeMode: "contain", source: tmp5 })];
  const obj4 = { style: tmp.textContainer, variant: "body-sm/medium", color: "text-muted", children: null };
  const intl = util.intl;
  obj4.children = intl.string(util.t.uDnXXj);
  items[1] = React4(Text_Text.Text, obj4);
  obj2.children = items;
  return hasOwnProperty(View, obj2);
}
