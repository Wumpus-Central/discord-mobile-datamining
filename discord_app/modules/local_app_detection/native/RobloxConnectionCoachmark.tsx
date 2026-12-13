// === Module 19939: RobloxConnectionCoachmark ===

// Module 19939 (RobloxConnectionCoachmark)
import initialize from "initialize" /* 504 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1188 */;
import AvatarUtils from "AvatarUtils" /* 1416 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1634 */;
import dismissible_content from "dismissible_content" /* 5076 */;
import themes from "themes" /* 5266 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5275 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import PlatformsDefault from "Platforms" /* 7478 */;
import ConnectedAccountsActionCreatorsDefault from "ConnectedAccountsActionCreators" /* 7690 */;
import authorizeConnectionDefault from "authorizeConnection" /* 7915 */;
import openUserSettings from "openUserSettings" /* 8273 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;
import ConnectedAccountsStore from "ConnectedAccountsStore" /* 7476 */;
import UserStore from "UserStore" /* 1389 */;
import LocalAppDetectionStore from "LocalAppDetectionStore" /* 15694 */;

require = fn;
function RobloxIcon(theme) {
  const tmp = closure_15();
  const isThemeDarkResult = themes.isThemeDark(theme.theme);
  let str = "white";
  value = PlatformsDefault.get(constants2.ROBLOX);
  if (isThemeDarkResult) {
    str = "black";
  }
  const icon = value.icon;
  const obj3 = { style: null, children: null };
  items = [tmp.robloxIconContainer, { backgroundColor: str }];
  obj3.style = items;
  const source = AvatarUtils.makeSource(isThemeDarkResult ? icon.darkPNG : icon.lightPNG);
  const tmp2Result = AvatarUtils;
  obj3.children = state(native.Icon, { size: native.IconSizes.LARGE, source, disableColor: true });
  return state(View, obj3);
}
function UserIcon() {
  const tmp = closure_15();
  items = [UserStore];
  const obj2 = { style: tmp.avatarContainer, children: null };
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  const items1 = [state(View, { style: tmp.avatarInnerBorder }), ];
  const obj3 = { style: tmp.avatarInnerBorder };
  items1[1] = state(native.Avatar, { size: native.AvatarSizes.NORMAL, user: stateFromStores, guildId: "fileFinishedImporting" });
  obj2.children = items1;
  return gesture(View, obj2);
}
const View = fn(17).View;
const Constants = fn(1071);
({ AnalyticsLocations: closure_9, PlatformTypes: closure_10, UserSettingsSections: closure_11 } = Constants);
const ContentDismissActionType = fn(5090).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: map1, jsxs: closure_14 } = jsxProd);
const createStyles = fn(5244);
let obj2 = { robloxIconContainer: null, content: null, text: null, avatarContainer: null, avatarInnerBorder: null };
let size = { width: 40, height: 40, borderRadius: nativeDefault.radii.md, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj2.robloxIconContainer = size;
obj2.content = { paddingHorizontal: nativeDefault.space.PX_16 };
obj2.text = { textAlign: "center" };
obj2.avatarContainer = { position: "relative" };
const size1 = { zIndex: 1, position: "absolute", borderColor: nativeDefault.colors.BORDER_STRONG, borderRadius: nativeDefault.radii.round, borderWidth: 1, width: "100%", height: "100%" };
obj2.avatarInnerBorder = size1;
let closure_15 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/local_app_detection/native/RobloxConnectionCoachmark.tsx");

export default function RobloxConnectionActionSheet(markAsDismissed) {
  markAsDismissed = markAsDismissed.markAsDismissed;
  function handleCancel() {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    if (markAsDismissed != null) {
      tmp2(ContentDismissActionType.DISMISS);
    }
  }
  const tmp = closure_15();
  let obj2 = { startExpanded: true, contentStyles: tmp.content, header: null, onDismiss: null, children: null };
  let obj = markAsDismissed(5304);
  obj2.header = closure_13(markAsDismissed(7652).BottomSheetTitleHeader, { title: null, leading: closure_13(markAsDismissed(7710).ActionSheetCloseButton, { onPress: handleCancel }) });
  obj2.onDismiss = function onDismiss() {
    return markAsDismissed(ContentDismissActionType.DISMISS);
  };
  let obj4 = { spacing: 24, style: { paddingBottom: useSafeAreaInsetsDefault().bottom }, children: null };
  const obj5 = { justify: "center", align: "center", direction: "horizontal", children: null };
  items = [closure_13(RobloxIcon, { theme: obj.useThemeContext().theme }), , ];
  let obj3 = { title: null, leading: closure_13(markAsDismissed(7710).ActionSheetCloseButton, { onPress: handleCancel }) };
  items[1] = closure_13(markAsDismissed(7913).MoreHorizontalIcon, { size: "md", color: nativeDefault.colors.ICON_MUTED, accessible: false });
  items[2] = closure_13(UserIcon, {});
  obj5.children = items;
  const items1 = [closure_14(markAsDismissed(5761).Stack, obj5), , ];
  const obj7 = { justify: "center", children: null };
  const obj8 = { variant: "heading-xl/semibold", style: tmp.text, children: null };
  const intl = markAsDismissed(1113).intl;
  obj8.children = intl.string(markAsDismissed(1113).t.t3asUZ);
  const items2 = [closure_13(markAsDismissed(5762).Text, obj8), ];
  const obj9 = { variant: "body-md/medium", style: tmp.text, children: null };
  const intl2 = markAsDismissed(1113).intl;
  obj9.children = intl2.string(markAsDismissed(1113).t.no96NU);
  items2[1] = closure_13(markAsDismissed(5762).Text, obj9);
  obj7.children = items2;
  items1[1] = closure_14(markAsDismissed(5761).Stack, obj7);
  const obj10 = { children: null };
  const obj11 = { text: null, icon: null, iconPosition: "end", size: "lg", onPress: null };
  const intl3 = markAsDismissed(1113).intl;
  obj11.text = intl3.string(markAsDismissed(1113).t.ItuabN);
  const obj6 = { size: "md", color: nativeDefault.colors.ICON_MUTED, accessible: false };
  obj11.icon = closure_13(markAsDismissed(14755).WindowLaunchIcon, { size: "sm", color: nativeDefault.colors.WHITE });
  obj11.onPress = function handleConnect() {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    if (markAsDismissed != null) {
      tmp4(ContentDismissActionType.PRIMARY);
    }
    authorizeConnectionDefault({ platformType: constants2.ROBLOX, location: constants.ROBLOX_CONNECTION_ACTION_SHEET });
    const obj2 = { platformType: constants2.ROBLOX, location: constants.ROBLOX_CONNECTION_ACTION_SHEET };
    openUserSettings.openUserSettings({ screen: constants3.CONNECTIONS });
    const obj4 = { screen: constants3.CONNECTIONS };
  };
  const items3 = [closure_13(markAsDismissed(5776).Button, obj11), ];
  const obj13 = { text: null, variant: "secondary", size: "lg", onPress: null };
  const intl4 = markAsDismissed(1113).intl;
  obj13.text = intl4.string(markAsDismissed(1113).t.DiGJy3);
  obj13.onPress = handleCancel;
  items3[1] = closure_13(markAsDismissed(5776).Button, obj13);
  obj10.children = items3;
  items1[2] = closure_14(markAsDismissed(5761).Stack, obj10);
  obj4.children = items1;
  obj2.children = closure_14(markAsDismissed(5761).Stack, obj4);
  return closure_13(markAsDismissed(7653).BottomSheet, obj2);
};
export function useShouldShowRobloxConnectionCoachmark() {
  items = [LocalAppDetectionStore];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () => appInstalled.isAppInstalled(stateFromStores(15695).DetectableAppNames.ROBLOX));
  const tmp2 = hasRoloxAccount(noop.useState(false), 2);
  const first = tmp2[0];
  dependencyMap = tmp2[1];
  let obj = stateFromStores(504);
  const items1 = [ConnectedAccountsStore];
  const stateFromStoresObject = stateFromStores(504).useStateFromStoresObject(items1, () => {
    const obj = { fetchingAccounts: ConnectedAccountsStore.isFetching(), hasRoloxAccount: null };
    const accounts = ConnectedAccountsStore.getAccounts();
    obj.hasRoloxAccount = null != accounts.find((type) => type.type === constants.ROBLOX);
    return obj;
  });
  ({ fetchingAccounts, hasRoloxAccount } = stateFromStoresObject);
  const items2 = [first, stateFromStores];
  const effect = noop.useEffect(() => {
    let tmp = stateFromStores;
    if (stateFromStores) {
      tmp = !first;
    }
    if (tmp) {
      dependencyMap(true);
      const response = ConnectedAccountsActionCreatorsDefault.fetch();
    }
  }, items2);
  const items3 = [hasRoloxAccount];
  const effect1 = noop.useEffect(() => {
    if (hasRoloxAccount) {
      const obj2 = { dismissAction: ContentDismissActionType.INDIRECT_ACTION };
      const result = DismissibleContentUnsafeUtils.UNSAFE_markDismissibleContentAsDismissed(dismissible_content.DismissibleContent.ROBLOX_CONNECTION_COACHMARK, obj2);
    }
  }, items3);
  let tmp7 = !fetchingAccounts;
  if (!fetchingAccounts) {
    tmp7 = stateFromStores;
  }
  if (tmp7) {
    tmp7 = !hasRoloxAccount;
  }
  return tmp7;
}