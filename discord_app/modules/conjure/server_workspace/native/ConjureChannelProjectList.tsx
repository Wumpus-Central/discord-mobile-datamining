// discord_app/modules/conjure/server_workspace/native/ConjureChannelProjectList.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import router_utils from "../../../routing/router_utils.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ConjureRemixSheet from "../../remix/native/ConjureRemixSheet.tsx";
import conjureStandaloneScenes from "../../builder/native/conjureStandaloneScenes.tsx";
import conjureServerProjectSidebar from "../conjureServerProjectSidebar.tsx";
import ConjureProjectMoreSheet from "../../projects/native/ConjureProjectMoreSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureProjectMoreSheetDefault = ConjureProjectMoreSheet;

require = fn;
const View = fn(17).View;
const Routes = fn(1071).Routes;
const StaticChannelRoute = fn(5256).StaticChannelRoute;
const RedesignChannelListConstants = fn(5963);
({ CHANNEL_MARGIN_VERTICAL, CHANNEL_PADDING_VERTICAL } = RedesignChannelListConstants);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const more = "more";
const rect = {
  top: nativeDefault.space.PX_10,
  bottom: nativeDefault.space.PX_10,
  left: nativeDefault.space.PX_6,
  right: nativeDefault.space.PX_8,
};
const createStyles = fn(5398);
let obj = {
  rowOuter: { flexDirection: "row", alignSelf: "stretch", alignItems: "center" },
  unreadContainer: {
    width: nativeDefault.space.PX_8,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    alignSelf: "stretch",
  },
  unreadIcon: null,
  spineSpacer: null,
  spineCurve: null,
  spineContinuation: null,
  itemShell: null,
  itemShellSelected: null,
  mainPress: null,
  trailing: null,
  spinner: null,
  dismissButton: null,
};
let size = {
  width: nativeDefault.space.PX_8,
  height: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE,
  marginLeft: -nativeDefault.space.PX_4,
  marginTop: nativeDefault.space.PX_12,
};
obj.unreadIcon = size;
let obj2 = {
  width: nativeDefault.space.PX_8,
  alignItems: "flex-start",
  justifyContent: "flex-start",
  alignSelf: "stretch",
};
obj.spineSpacer = { width: nativeDefault.space.PX_26 };
const size1 = {
  position: "absolute",
  left: 23,
  top: 0,
  height: "50%",
  width: nativeDefault.space.PX_12,
  borderLeftWidth: 2,
  borderBottomWidth: 2,
  borderBottomLeftRadius: nativeDefault.radii.sm,
  borderColor: nativeDefault.colors.BORDER_STRONG,
};
obj.spineCurve = size1;
const rect1 = {
  position: "absolute",
  left: 23,
  top: "50%",
  bottom: 0,
  marginTop: -nativeDefault.space.PX_8,
  width: 2,
  backgroundColor: nativeDefault.colors.BORDER_STRONG,
};
obj.spineContinuation = rect1;
let obj4 = { width: nativeDefault.space.PX_26 };
obj.itemShell = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  marginVertical: CHANNEL_MARGIN_VERTICAL,
  marginStart: nativeDefault.space.PX_4,
  marginEnd: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS,
  overflow: "hidden",
};
let obj5 = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  marginVertical: CHANNEL_MARGIN_VERTICAL,
  marginStart: nativeDefault.space.PX_4,
  marginEnd: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS,
  overflow: "hidden",
};
obj.itemShellSelected = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_SELECTED };
let obj6 = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_SELECTED };
obj.mainPress = {
  flex: 1,
  minWidth: 0,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingStart: nativeDefault.space.PX_8,
  paddingEnd: nativeDefault.space.PX_4,
  paddingVertical: CHANNEL_PADDING_VERTICAL,
};
let obj7 = {
  flex: 1,
  minWidth: 0,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingStart: nativeDefault.space.PX_8,
  paddingEnd: nativeDefault.space.PX_4,
  paddingVertical: CHANNEL_PADDING_VERTICAL,
};
obj.trailing = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, flexShrink: 0 };
let obj9 = { transform: null };
let items = [{ scale: 0.7 }];
obj9.transform = items;
obj.spinner = obj9;
const size2 = {
  height: nativeDefault.space.PX_20,
  width: nativeDefault.space.PX_24,
  marginEnd: nativeDefault.space.PX_6,
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};
obj.dismissButton = size2;
let closure_11 = createStyles.createStyles(obj);
let closure_12 = noop.memo(function ConjureChannelProjectRow(project) {
  project = project.project;
  const guildId = project.guildId;
  const selected = project.selected;
  let onPress;
  let callback1;
  let memo;
  let callback2;
  let callback3;
  const tmp = closure_11();
  const id = project.id;
  const conjureRailTabActivity = project(selected[8]).useConjureRailTabActivity(id);
  const arr = guildId(selected[9])(id, guildId, { subscribePresence: true });
  let obj = project(selected[8]);
  let result = project(selected[9]).formatConjureActiveUsersAriaLabel(arr);
  const ChannelModes = tmp2(tmp3[10]).ChannelModes;
  if (selected) {
    let SELECTED = ChannelModes.SELECTED;
  } else {
    SELECTED = tmp5 ? ChannelModes.UNREAD_IMPORTANT : ChannelModes.DEFAULT;
  }
  items = [guildId, id];
  onPress = id.useCallback(() => {
    const result = conjureStandaloneScenes.pushServerProjectScreen(guildId, id, "project_list", { replace: true });
  }, items);
  const items1 = [guildId, id, selected];
  callback1 = id.useCallback(() => {
    const result = conjureServerProjectSidebar.dismissConjureServerProject(id);
    if (selected) {
      router_utils.transitionTo(Routes.CHANNEL(guildId, StaticChannelRoute.CONJURE_PROJECT), {
        navigationReplace: true,
      });
      const tmpResult = router_utils;
    }
  }, items1);
  const items2 = [guildId];
  memo = id.useMemo(
    () =>
      conjureStandaloneScenes.projectOpener(guildId, (id) =>
        project(selected[11]).pushServerProjectScreen(guildId, id, "remix", { replace: true }),
      ),
    items2,
  );
  const items3 = [guildId, memo, project];
  callback2 = id.useCallback(() => {
    const obj2 = {
      key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY,
      content: metroImportDefault(ConjureRemixSheetDefault, { project, currentGuildId: guildId, onRemixed: memo }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items3);
  const items4 = [guildId, callback1, onPress, callback2, project];
  callback3 = id.useCallback(() => {
    const obj2 = {
      key: ConjureProjectMoreSheet.CONJURE_PROJECT_MORE_SHEET_KEY,
      content: metroImportDefault(ConjureProjectMoreSheetDefault, {
        project,
        guildId,
        openChat,
        onMakeCopy: callback2,
        onDismiss: callback1,
      }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items4);
  const items5 = [callback3];
  const items6 = [project.name, ,];
  const callback4 = id.useCallback((nativeEvent) => {
    if (nativeEvent.nativeEvent.actionName === more) {
      callback3();
    }
  }, items5);
  if ("working" === conjureRailTabActivity) {
    const intl2 = tmp2(tmp3[17]).intl;
    let stringResult = intl2.string(tmp6(tmp3[18])["Y8pS+n"]);
  } else {
    stringResult = null;
    if (tmp5) {
      const intl = tmp2(tmp3[17]).intl;
      stringResult = intl.string(tmp6(tmp3[18])["N+3Pzk"]);
    }
  }
  items6[1] = stringResult;
  items6[2] = result;
  const found = items6.filter((item) => null != item);
  const joined = found.join(", ");
  const intl3 = tmp2(tmp3[17]).intl;
  const combined = "" + intl3.string(tmp6(tmp3[18]).bWzWw9) + ", " + project.name;
  const items7 = [callback2(onPress, { style: tmp.spineCurve, pointerEvents: "none" }), ,];
  let tmp20Result = null;
  if (!project.isLast) {
    const obj3 = { style: tmp.spineContinuation, pointerEvents: "none" };
    tmp20Result = tmp20(tmp19, obj3);
  }
  items7[1] = tmp20Result;
  const obj4 = { style: tmp.rowOuter, children: null };
  const obj5 = { style: tmp.unreadContainer, children: null };
  let tmp20Result4 = null;
  if ("unread" === conjureRailTabActivity && !selected) {
    const obj6 = { style: tmp.unreadIcon };
    tmp20Result4 = tmp20(tmp19, obj6);
  }
  obj5.children = tmp20Result4;
  const items8 = [callback2(onPress, obj5), callback2(onPress, { style: tmp.spineSpacer })];
  const items9 = [tmp.itemShell];
  let itemShellSelected = selected;
  if (selected) {
    itemShellSelected = tmp.itemShellSelected;
  }
  const obj8 = { style: items9, children: null };
  items9[1] = itemShellSelected;
  const obj9 = {
    style: tmp.mainPress,
    onPress,
    onLongPress: callback3,
    accessible: true,
    accessibilityRole: "button",
    accessibilityLabel: joined,
    accessibilityState: { selected },
    accessibilityActions: null,
    onAccessibilityAction: null,
    children: null,
  };
  const obj10 = { name: more, label: null };
  const intl4 = tmp2(tmp3[17]).intl;
  obj10.label = intl4.string(project(selected[17]).t["UKOtz+"]);
  const items10 = [obj10];
  obj9.accessibilityActions = items10;
  obj9.onAccessibilityAction = callback4;
  const items11 = [
    callback2(guildId(selected[20]), { project, size: "header" }),
    callback2(project(selected[10]).BaseChannelName, { name: project.name, mode: SELECTED }),
  ];
  if (arr.length > 0) {
    const obj12 = { style: tmp.trailing, children: null };
    let tmp20Result5 = null;
    if (arr.length > 0) {
      const obj13 = { users: arr, guildId, size: "sm", maxAvatars: 3, accessible: false };
      tmp20Result5 = tmp20(tmp2(tmp3[21]).ConjureBouncingAvatarPile, obj13);
    }
    const items12 = [tmp20Result5];
    let tmp20Result6 = null;
    if (tmp8) {
      const obj14 = { size: "small", style: tmp.spinner };
      tmp20Result6 = tmp20(tmp2(tmp3[22]).ActivityIndicator, obj14);
    }
    items12[1] = tmp20Result6;
    obj12.children = items12;
    let tmp18Result = tmp18(tmp19, obj12);
  } else {
    tmp18Result = null;
  }
  const obj15 = { children: null };
  items11[2] = tmp18Result;
  obj9.children = items11;
  const items13 = [callback3(project(selected[19]).AnimatedPressableHighlight, obj9)];
  const obj16 = {
    style: tmp.dismissButton,
    hitSlop: rect,
    onPress: callback1,
    accessibilityRole: "button",
    accessibilityLabel: combined,
    children: null,
  };
  const obj11 = { name: project.name, mode: SELECTED };
  let obj2 = { style: tmp.spineCurve, pointerEvents: "none" };
  const obj7 = { style: tmp.spineSpacer };
  const tmp2Result = project(selected[9]);
  const tmp6Result = guildId(selected[23]);
  obj16.children = callback2(project(selected[24]).XSmallIcon, {
    size: "xs",
    color: guildId(selected[6]).colors.INTERACTIVE_ICON_DEFAULT,
  });
  items13[1] = callback2(tmp6Result, obj16);
  obj8.children = items13;
  items8[2] = callback3(onPress, obj8);
  obj4.children = items8;
  items7[2] = callback3(onPress, obj4);
  obj15.children = items7;
  return callback3(onPress, obj15);
});
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_workspace/native/ConjureChannelProjectList.tsx");

export default function ConjureChannelProjectList(openProjectId) {
  ({ guildId: require, projects } = openProjectId);
  openProjectId = openProjectId.openProjectId;
  let tmp = null;
  if (0 !== projects.length) {
    const obj = {
      children: projects.map((project, index) =>
        metroImportDefault(
          closure_12,
          { project, guildId, isLast: index === projects.length - 1, selected: project.id === openProjectId },
          project.id,
        ),
      ),
    };
    tmp = closure_7(View, obj);
  }
  return tmp;
}
