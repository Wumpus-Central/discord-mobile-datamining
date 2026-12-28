// discord_app/modules/app_dms/native/AppDMOptionsBottomSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import showUserProfileActionSheetDefault from "../../user_profile/native/showUserProfileActionSheet.tsx";
import openUserSettings from "../../user_settings/core/native/openUserSettings.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthorizedAppsStore from "../../oauth2/AuthorizedAppsStore.tsx";

require = fn;
const View = fn(17).View;
const UserSettingsSections = fn(1071).UserSettingsSections;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  sheet: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
  content: { paddingLeft: 16, paddingRight: 16, paddingBottom: 24 },
};
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_dms/native/AppDMOptionsBottomSheet.tsx");

export default function AppDMOptionsBottomSheet(userId) {
  userId = userId.userId;
  const channel = userId.channel;
  const application = userId.application;
  let tmp = closure_9();
  items = [AuthorizedAppsStore];
  const stateFromStores = userId(application[7]).useStateFromStores(items, () => {
    let id;
    if (application != null) {
      id = application.id;
    }
    return AuthorizedAppsStore.getNewestTokenForApplication(id);
  });
  let id;
  let obj = userId(application[7]);
  if (application != null) {
    id = application.id;
  }
  let obj2 = {
    applicationId: id,
    projectId: null,
    shouldFetch: true,
    entryPoint: "bot_dm",
    location: "AppDMOptionsBottomSheet",
  };
  let conjureProjectId;
  if (application != null) {
    conjureProjectId = application.conjureProjectId;
  }
  obj2.projectId = conjureProjectId;
  const tmp5Result = channel(application[8])(obj2);
  const items1 = [channel.id, userId];
  const items2 = [application, stateFromStores];
  const callback = stateFromStores.useCallback(() => {
    showUserProfileActionSheetDefault({ userId, channelId: channel.id });
    ActionSheetActionCreatorsDefault.hideActionSheet();
  }, items1);
  const callback1 = stateFromStores.useCallback(() => {
    let tmp = null != application;
    if (tmp) {
      tmp = null != stateFromStores;
    }
    if (tmp) {
      const obj2 = { screen: UserSettingsSections.AUTHORIZED_APP, params: null };
      const obj3 = { oauth2Token: stateFromStores };
      obj2.params = obj3;
      openUserSettings.openUserSettings(obj2);
      ActionSheetActionCreatorsDefault.hideActionSheet();
    }
  }, items2);
  const effect = stateFromStores.useEffect(() => {
    const response = channel(application[12]).fetch();
  }, []);
  let obj3 = { startExpanded: true, backgroundStyles: tmp.sheet, children: null };
  let obj4 = { style: tmp.content, children: null };
  let tmp12Result = null;
  if (null != tmp5Result) {
    ({ label: obj5.label, onEdit: obj5.onPress } = tmp5Result);
    tmp12Result = closure_7(tmp2(tmp3[15]).TableRow, { label: null, onPress: null });
    const obj6 = { label: null, onPress: null };
  }
  const obj7 = { hasIcons: false, children: null };
  const items3 = [tmp12Result, ,];
  const obj8 = { label: null, onPress: null };
  const intl = tmp2(tmp3[16]).intl;
  obj8.label = intl.string(userId(application[16]).t.iXAna6);
  obj8.onPress = callback;
  items3[1] = closure_7(userId(application[15]).TableRow, obj8);
  const obj15 = { label: null, onPress: null, disabled: null };
  const intl2 = tmp2(tmp3[16]).intl;
  obj15.label = intl2.string(userId(application[16]).t.KUsDNI);
  obj15.onPress = callback1;
  obj15.disabled = null == stateFromStores;
  items3[2] = closure_7(userId(application[15]).TableRow, obj15);
  obj7.children = items3;
  obj4.children = closure_8(userId(application[14]).TableRowGroup, obj7);
  obj3.children = closure_7(View, obj4);
  return closure_7(userId(application[13]).BottomSheet, obj3);
}
