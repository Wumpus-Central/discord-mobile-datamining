// discord_app/modules/conjure/projects/native/ConjureProjectGroupList.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import KeyboardManagerUtils from "../../../../utils/native/KeyboardManagerUtils.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import conjureServerProject from "../../server_workspace/conjureServerProject.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ActivityIndicator_ActivityIndicator from "../../../../design/components/ActivityIndicator/native/ActivityIndicator.native.tsx";
import GuildIcon from "../../../guild/native/GuildIcon.tsx";
import ChevronSmallRightIcon from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallRightIcon.tsx";
import native from "../../../../design/components/experimental/native.tsx";
import openConjureHomeScreenDefault from "../../home/native/openConjureHomeScreen.tsx";
import MagicWandIcon from "../../../../design/components/Icon/native/redesign/generated/MagicWandIcon.tsx";
import openConjureProject from "../openConjureProject.tsx";
import ChevronSmallDownIcon2 from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallDownIcon.tsx";
import ConjureProjectGroupsTypes from "../../project_groups/ConjureProjectGroupsTypes.tsx";
import useConjureProjectGroupState from "../../project_groups/useConjureProjectGroupState.tsx";
import useConjureActiveProjectGroupsDefault from "../../project_groups/useConjureActiveProjectGroups.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../../stores/GuildStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";
import ConjureProjectStore from "../ConjureProjectStore.tsx";

const require = globalThis.__r;
const GuildIconDefault = GuildIcon;

require = fn;
function ActivityIndicatorBadge(activity) {
  const tmp = closure_15();
  const obj = { style: tmp.trailingIndicator, children: null };
  if ("unread" === activity.activity) {
    const obj2 = { style: tmp.unreadDot };
    let tmp2Result = closure_1_11(timestampProducer, obj2);
  } else {
    tmp2Result = closure_1_11(ActivityIndicator_ActivityIndicator.ActivityIndicator, { size: "small" });
  }
  obj.children = tmp2Result;
  return closure_1_11(timestampProducer, obj);
}
function SubLabelText(arg0) {
  ({ children, style } = arg0);
  return closure_1_11(Text_Text.Text, {
    variant: "body-xs/normal",
    color: "text-subtle",
    lineClamp: 1,
    style,
    children,
  });
}
function ProjectRows(arg0) {
  ({ projects, groupGuildId: require, showScope } = arg0);
  if (showScope === undefined) {
    showScope = false;
  }
  _slicedToArray = undefined;
  const tmp = closure_15();
  dependencyMap = tmp;
  [tmp3, c3] = noop.useState(false);
  let tmp4 = !tmp3;
  if (!tmp3) {
    tmp4 = projects.length > ConjureProjectGroupsTypes.CONJURE_PROJECT_GROUP_PAGE_SIZE;
  }
  let substr = projects;
  if (tmp4) {
    substr = projects.slice(0, ConjureProjectGroupsTypes.CONJURE_PROJECT_GROUP_PAGE_SIZE);
  }
  const obj = { style: tmp.rows, children: null };
  items = [substr.map((project) => closure_2_11(closure_18, { project, groupGuildId, showScope }, project.id))];
  let tmp9Result = null;
  if (tmp4) {
    const obj2 = {
      style(pressed) {
        let showMorePressed = pressed.pressed;
        items = [closure_2.showMore];
        if (showMorePressed) {
          showMorePressed = closure_2.showMorePressed;
        }
        items[1] = showMorePressed;
        return items;
      },
      accessibilityRole: "button",
      accessibilityState: { expanded: false },
      onPress() {
        return _undefined(true);
      },
      children: null,
    };
    const obj3 = { style: tmp.showMoreIcon, "aria-hidden": true, children: null };
    const obj4 = { size: "sm", color: showScope(575).colors.ICON_MUTED };
    obj3.children = closure_11(ChevronSmallDownIcon2.ChevronSmallDownIcon, obj4);
    const items1 = [closure_11(closure_6, obj3)];
    const obj5 = { variant: "body-sm/medium", color: "text-muted", children: null };
    const intl = util.intl;
    obj5.children = intl.string(showScope(4499).RnfkKs);
    items1[1] = closure_11(Text_Text.Text, obj5);
    obj2.children = items1;
    tmp9Result = closure_12(closure_5, obj2);
  }
  items[1] = tmp9Result;
  obj.children = items;
  return closure_12(closure_6, obj);
}
function ActiveProjectsGroup(projects) {
  const tmp = closure_15();
  const intl = util.intl;
  const obj = { style: tmp.group, children: null };
  const obj2 = { style: tmp.groupHeader, children: null };
  const obj3 = { style: tmp.groupTitle, accessibilityRole: "header", children: null };
  const stringResult = intl.string(_modDef4499.iKycVJ);
  items = [
    closure_1_11(MagicWandIcon.MagicWandIcon, { size: "xs", color: nativeDefault.colors.ICON_MUTED }),
    closure_1_11(Text_Text.Text, {
      variant: "body-sm/medium",
      color: "text-subtle",
      lineClamp: 1,
      style: tmp.groupName,
      children: stringResult,
    }),
  ];
  obj3.children = items;
  obj2.children = application_id(timestampProducer, obj3);
  const items1 = [
    closure_1_11(timestampProducer, obj2),
    closure_1_11(ProjectRows, { projects: projects.projects, showScope: true }),
  ];
  obj.children = items1;
  return application_id(timestampProducer, obj);
}
function ProjectGroup(arg0) {
  ({ title, icon, guild, onOpen, projects } = arg0);
  ({ groupKey, forceExpanded } = arg0);
  const tmp = closure_15();
  const conjureProjectGroupCollapsed = useConjureProjectGroupState.useConjureProjectGroupCollapsed(
    groupKey,
    forceExpanded,
  );
  ({ collapsed, toggle } = conjureProjectGroupCollapsed);
  const conjureProjectGroupActivity = useConjureProjectGroupState.useConjureProjectGroupActivity(projects);
  if (collapsed) {
    let ChevronSmallDownIcon = ChevronSmallRightIcon.ChevronSmallRightIcon;
  } else {
    ChevronSmallDownIcon = ChevronSmallDownIcon2.ChevronSmallDownIcon;
  }
  if (null != guild) {
    const obj3 = { guild, size: GuildIcon.GuildIconSizes.XSMALL_20, selected: false, style: tmp.groupIcon };
    icon = closure_1_11(GuildIconDefault, obj3);
  }
  const obj4 = { children: null };
  items = [
    icon,
    closure_1_11(Text_Text.Text, {
      variant: "body-sm/medium",
      color: "text-subtle",
      lineClamp: 1,
      style: tmp.groupName,
      children: title,
    }),
  ];
  obj4.children = items;
  const tmp6Result = application_id(state, obj4);
  let tmp13 = collapsed;
  if (collapsed) {
    tmp13 = null != conjureProjectGroupActivity;
  }
  const intl = util.intl;
  const tmp15 = _modDef4499;
  if (collapsed) {
    let bEFqlW = tmp15.bEFqlW;
    let tmp17 = importDefault;
  } else {
    bEFqlW = tmp15["+0dHt6"];
    tmp17 = importDefault;
  }
  const formatToPlainStringResult = intl.formatToPlainString(bEFqlW, { name: title });
  const obj6 = { style: tmp.group, children: null };
  if (null != onOpen) {
    const obj7 = { style: tmp.groupHeader, children: null };
    const obj8 = {
      scaleAmountInPx: 4,
      style: tmp.groupTitle,
      accessibilityRole: "button",
      accessibilityLabel: title,
      onPress: onOpen,
      children: tmp6Result,
    };
    const items1 = [closure_1_11(native.PressableScale, obj8), ,];
    let tmp11Result = null;
    if (tmp13) {
      const obj9 = { activity: conjureProjectGroupActivity };
      tmp11Result = closure_1_11(ActivityIndicatorBadge, obj9);
    }
    items1[1] = tmp11Result;
    const obj10 = {
      scaleAmountInPx: 4,
      hitSlop: PX_8,
      accessibilityRole: "button",
      accessibilityState: null,
      accessibilityLabel: null,
      onPress: null,
      children: null,
    };
    const obj11 = { expanded: !collapsed };
    obj10.accessibilityState = obj11;
    obj10.accessibilityLabel = formatToPlainStringResult;
    obj10.onPress = toggle;
    const obj12 = { size: "xs", color: tmp17(575).colors.ICON_MUTED };
    obj10.children = closure_1_11(ChevronSmallDownIcon, obj12);
    items1[2] = closure_1_11(native.PressableScale, obj10);
    obj7.children = items1;
    let tmp6Result2 = application_id(timestampProducer, obj7);
  } else {
    const obj13 = {
      scaleAmountInPx: 4,
      style: tmp.groupHeader,
      accessibilityRole: "button",
      accessibilityState: null,
      accessibilityLabel: null,
      onPress: null,
      children: null,
    };
    const obj14 = { expanded: !collapsed };
    obj13.accessibilityState = obj14;
    obj13.accessibilityLabel = formatToPlainStringResult;
    obj13.onPress = toggle;
    const obj15 = { style: tmp.groupTitle, children: tmp6Result };
    const items2 = [closure_1_11(timestampProducer, obj15), ,];
    let tmp11Result3 = null;
    if (tmp13) {
      const obj16 = { activity: conjureProjectGroupActivity };
      tmp11Result3 = closure_1_11(ActivityIndicatorBadge, obj16);
    }
    items2[1] = tmp11Result3;
    const obj17 = { size: "xs", color: tmp17(575).colors.ICON_MUTED };
    items2[2] = closure_1_11(ChevronSmallDownIcon, obj17);
    obj13.children = items2;
    tmp6Result2 = application_id(native.PressableScale, obj13);
  }
  const items3 = [tmp6Result2];
  let tmp11Result4 = null;
  if (!collapsed) {
    const obj18 = { projects, groupGuildId: null };
    let id;
    if (guild != null) {
      id = guild.id;
    }
    obj18.groupGuildId = id;
    tmp11Result4 = closure_1_11(ProjectRows, obj18);
  }
  items3[1] = tmp11Result4;
  obj6.children = items3;
  return application_id(timestampProducer, obj6);
}
function ServerProjectGroup(guildId) {
  guildId = guildId.guildId;
  ({ projects, forceExpanded } = guildId);
  items = [GuildStore];
  const items1 = [guildId];
  const stateFromStores = guildId(504).useStateFromStores(items, () => GuildStore.getGuild(guildId), items1);
  const items2 = [guildId];
  let obj2 = { groupKey: guildId, title: null, guild: null, onOpen: null, projects: null, forceExpanded: null };
  let name;
  const callback = noop.useCallback(() => {
    const result = KeyboardManagerUtils.dismissGlobalKeyboard();
    ActionSheetActionCreatorsDefault.hideAllActionSheets();
    openConjureProject.openConjureProject(guildId);
  }, items2);
  if (stateFromStores != null) {
    name = stateFromStores.name;
  }
  if (name == null) {
    const intl = guildId(1114).intl;
    name = intl.string(_modDef4499["6bhivN"]);
  }
  obj2.title = name;
  obj2.guild = stateFromStores;
  let tmp9;
  if (null != stateFromStores) {
    tmp9 = callback;
  }
  obj2.onOpen = tmp9;
  obj2.projects = projects;
  obj2.forceExpanded = forceExpanded;
  return closure_11(ProjectGroup, obj2);
}
get_ActivityIndicator = fn(17);
({ Pressable: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12, Fragment: map1 } = jsxProd);
const PX_20 = nativeDefault.space.PX_20;
const PX_8 = nativeDefault.space.PX_8;
const createStyles = fn(5398);
let obj = {
  state: { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 },
  trailingIndicator: null,
  rows: null,
  row: null,
  deleting: null,
  icon: null,
  statusBadge: null,
  statusSpinner: null,
  rowBody: null,
  rowName: null,
  subLabel: null,
  subLabelDot: null,
  shareTarget: null,
  shareTargetIcon: null,
  shareTargetLabel: null,
  unreadPill: null,
  unreadDot: null,
  showMore: null,
  showMorePressed: null,
  showMoreIcon: null,
  group: null,
  groupHeader: null,
  groupTitle: null,
  groupIcon: null,
  groupName: null,
};
let size = {
  width: nativeDefault.space.PX_20,
  height: nativeDefault.space.PX_20,
  alignItems: "center",
  justifyContent: "center",
};
obj.trailingIndicator = size;
let obj3 = { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
obj.rows = { gap: nativeDefault.space.PX_4 };
let obj4 = { gap: nativeDefault.space.PX_4 };
obj.row = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  marginHorizontal: -nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.md,
};
obj.deleting = { opacity: 0.5 };
obj.icon = { flexShrink: 0 };
const size1 = {
  position: "absolute",
  right: -nativeDefault.space.PX_8,
  bottom: -nativeDefault.space.PX_6,
  width: PX_20,
  height: PX_20,
  borderRadius: nativeDefault.radii.round,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
obj.statusBadge = size1;
let obj6 = { transform: null };
let items = [{ scale: 0.7 }];
obj6.transform = items;
obj.statusSpinner = obj6;
let obj5 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  marginHorizontal: -nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.md,
};
obj.rowBody = { flex: 1, gap: nativeDefault.space.PX_4 };
obj.rowName = { flexShrink: 1 };
let obj7 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj.subLabel = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6 };
const size2 = {
  width: nativeDefault.space.PX_4,
  height: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj.subLabelDot = size2;
let obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6 };
obj.shareTarget = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, flexShrink: 1 };
let obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, flexShrink: 1 };
obj.shareTargetIcon = { borderRadius: nativeDefault.radii.xs };
obj.shareTargetLabel = { flexShrink: 1 };
const size3 = {
  position: "absolute",
  left: -nativeDefault.space.PX_16,
  top: "50%",
  width: nativeDefault.space.PX_4,
  height: nativeDefault.space.PX_8,
  marginTop: -nativeDefault.space.PX_4,
  borderTopRightRadius: nativeDefault.radii.xs,
  borderBottomRightRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE,
};
obj.unreadPill = size3;
const size4 = {
  width: nativeDefault.space.PX_8,
  height: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
};
obj.unreadDot = size4;
let obj10 = { borderRadius: nativeDefault.radii.xs };
obj.showMore = {
  flexDirection: "row",
  alignItems: "center",
  minHeight: nativeDefault.space.PX_32,
  gap: nativeDefault.space.PX_12,
  marginHorizontal: -nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
};
let obj11 = {
  flexDirection: "row",
  alignItems: "center",
  minHeight: nativeDefault.space.PX_32,
  gap: nativeDefault.space.PX_12,
  marginHorizontal: -nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
};
obj.showMorePressed = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
let obj12 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj.showMoreIcon = { width: nativeDefault.space.PX_40, alignItems: "center" };
let obj13 = { width: nativeDefault.space.PX_40, alignItems: "center" };
obj.group = { gap: nativeDefault.space.PX_8 };
let obj14 = { gap: nativeDefault.space.PX_8 };
obj.groupHeader = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_32,
};
let obj15 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_32,
};
obj.groupTitle = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let obj16 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj.groupIcon = { borderRadius: nativeDefault.radii.xs };
obj.groupName = { flexShrink: 1 };
let closure_15 = createStyles.createStyles(obj);
let closure_18 = noop.memo(function ProjectRow(project) {
  project = project.project;
  let guild_id = project.groupGuildId;
  let flag = project.showScope;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = closure_15();
  const conjureHomeProjectState = project(15114).useConjureHomeProjectState(project.id);
  let stringResult3 = guild_id(15182)(project.id);
  let obj = project(15114);
  items = [ConjurePublishStatusStore];
  const items1 = [project.id];
  const stateFromStores = project(504).useStateFromStores(
    items,
    () => {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(project.id);
      let publishState;
      if (publishStatus != null) {
        publishState = publishStatus.publishState;
      }
      if (publishState == null) {
        publishState = null;
      }
      return publishState;
    },
    items1,
  );
  let obj2 = project(504);
  const items2 = [UserStore];
  const stateFromStores1 = project(504).useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let owner_user_id;
  if (!flag) {
    if (null == stateFromStores1) {
      owner_user_id = project.owner_user_id;
    }
  }
  let obj3 = project(504);
  let messageAuthorUser = null;
  if (null != owner_user_id) {
    messageAuthorUser = tmp2Result.useMessageAuthorUser(owner_user_id);
  }
  tmp2Result = project(12462);
  const name = project(5599).useName(messageAuthorUser);
  const tmp2Result7 = project(5599);
  let result = project(15114).conjureHomeProjectShowsDraft(conjureHomeProjectState, stateFromStores);
  const tmp2Result8 = project(15114);
  let conjureProjectShareTargetDetails = null;
  if (flag) {
    conjureProjectShareTargetDetails = tmp2Result9.useConjureProjectShareTargetDetails(project);
  }
  let tmp16 = !tmp15;
  let tmp17 = tmp16;
  if ("deleting" !== conjureHomeProjectState) {
    tmp17 = "in_progress" === conjureHomeProjectState;
  }
  if ("deleting" !== conjureHomeProjectState) {
    tmp16 = "unread" === conjureHomeProjectState;
  }
  tmp2Result9 = project(15184);
  let result1 = project(15114).conjureProjectActivityTimeLabel(project, "abbreviated");
  let stringResult = null;
  if (result) {
    const intl = tmp2(1114).intl;
    stringResult = intl.string(tmp5(4499).CSAaT0);
  }
  const tmp2Result10 = project(15114);
  if (tmp2Result11.isConjureProjectWithoutServer(project)) {
    const intl3 = tmp2(1114).intl;
    let stringResult1 = intl3.string(tmp5(4499).poYQxw);
  } else {
    stringResult1 = null;
    if (flag) {
      stringResult1 = null;
      if (null == conjureProjectShareTargetDetails) {
        stringResult1 = null;
        if (null != tmp2Result12.conjureServerProjectGuildId(project)) {
          const intl2 = tmp2(1114).intl;
          stringResult1 = intl2.string(tmp5(4499)["6bhivN"]);
        }
        tmp2Result12 = tmp2(5554);
      }
    }
  }
  if ("deleting" === conjureHomeProjectState) {
    const intl5 = tmp2(1114).intl;
    let stringResult2 = intl5.string(tmp5(4499).Yh5pAc);
  } else if (tmp17) {
    if (stringResult3 == null) {
      const intl4 = tmp2(1114).intl;
      stringResult3 = intl4.string(tmp5(4499)["Y8pS+n"]);
    }
    stringResult2 = stringResult3;
  } else {
    const items3 = [result1, , ,];
    let label;
    if (conjureProjectShareTargetDetails != null) {
      label = conjureProjectShareTargetDetails.label;
    }
    if (label == null) {
      label = stringResult1;
    }
    items3[1] = label;
    let tmp22 = null;
    if (null != messageAuthorUser) {
      tmp22 = name;
    }
    items3[2] = tmp22;
    items3[3] = stringResult;
    const found = items3.filter((item) => null != item);
    stringResult2 = found.join(" \u00B7 ");
  }
  const items4 = [project.name, stringResult2];
  let stringResult4 = null;
  if (tmp16) {
    const intl6 = tmp2(1114).intl;
    stringResult4 = intl6.string(tmp5(4499)["N+3Pzk"]);
  }
  items4[2] = stringResult4;
  const found1 = items4.filter((item) => {
    let tmp = null != item;
    if (tmp) {
      tmp = "" !== item;
    }
    return tmp;
  });
  if ("deleting" !== conjureHomeProjectState) {
    if (!tmp17) {
      if (null == conjureProjectShareTargetDetails) {
        if (null == messageAuthorUser) {
          let tmp28Result6 = null;
          if ("" !== stringResult2) {
            let obj4 = { children: stringResult2 };
            tmp28Result6 = closure_11(SubLabelText, obj4);
          }
        }
      }
      const obj5 = { style: tmp.subLabel, children: null };
      let tmp30 = null;
      if (null != result1) {
        const obj6 = { children: result1 };
        tmp30 = closure_11(SubLabelText, obj6);
      }
      const items5 = [tmp30, , ,];
      let tmp33 = null;
      if (null != result1) {
        const obj7 = { style: tmp.subLabelDot };
        tmp33 = closure_11(closure_6, obj7);
      }
      items5[1] = tmp33;
      if (null != conjureProjectShareTargetDetails) {
        const obj8 = { style: tmp.shareTarget, children: null };
        if ("guild" === conjureProjectShareTargetDetails.kind) {
          const obj9 = {
            guild: conjureProjectShareTargetDetails.guild,
            size: tmp2(6874).GuildIconSizes.XXSMALL,
            selected: false,
            style: tmp.shareTargetIcon,
          };
          let tmp40 = closure_11(tmp5(6874), obj9);
          let tmp39 = closure_11;
          const tmp5Result = tmp5(6874);
        } else {
          const obj10 = { size: "xxs", color: tmp5(575).colors.TEXT_SUBTLE };
          tmp39 = closure_11;
          tmp40 = closure_11(tmp2(11280).UserIcon, obj10);
        }
        const items6 = [tmp40];
        const obj11 = { style: tmp.shareTargetLabel, children: null };
        conjureProjectShareTargetDetails = conjureProjectShareTargetDetails.label;
        obj11.children = conjureProjectShareTargetDetails;
        items6[1] = tmp39(SubLabelText, obj11);
        obj8.children = items6;
        closure_12(closure_6, obj8);
      } else {
        let tmp28Result4 = null;
        if (null != messageAuthorUser) {
          tmp28Result4 = null;
          if (null != name) {
            const obj12 = { style: tmp.shareTarget, children: null };
            const obj13 = { user: messageAuthorUser, guildId: null, size: null, accessible: false };
            if (guild_id == null) {
              guild_id = project.guild_id;
            }
            obj13.guildId = guild_id;
            obj13.size = tmp2(1189).AvatarSizes.SIZE_16;
            const items7 = [closure_11(tmp2(1189).Avatar, obj13)];
            const obj14 = { style: tmp.shareTargetLabel, children: name };
            items7[1] = closure_11(SubLabelText, obj14);
            obj12.children = items7;
            tmp28Result4 = closure_12(closure_6, obj12);
          }
        }
        items5[2] = tmp28Result4;
        let tmp28Result5 = null;
        if (null != stringResult) {
          const obj15 = { children: null };
          const obj16 = { style: tmp.subLabelDot };
          const items8 = [closure_11(closure_6, obj16)];
          const obj17 = { children: stringResult };
          items8[1] = closure_11(SubLabelText, obj17);
          obj15.children = items8;
          tmp28Result5 = closure_12(closure_13, obj15);
        }
        items5[3] = tmp28Result5;
        obj5.children = items5;
        tmp28Result6 = closure_12(closure_6, obj5);
      }
    }
    const items9 = [tmp.row];
    let deleting = tmp15;
    if (tmp15) {
      deleting = tmp.deleting;
    }
    const obj18 = {
      style: null,
      disabled: null,
      onPress: null,
      accessibilityRole: "button",
      accessibilityLabel: null,
      accessibilityState: null,
      children: null,
    };
    items9[1] = deleting;
    obj18.style = items9;
    obj18.disabled = tmp15;
    obj18.onPress = function onPress() {
      let result = guild_id;
      if (guild_id == null) {
        result = conjureServerProject.conjureServerProjectGuildId(project);
      }
      if (null != result) {
        if (null != GuildStore.getGuild(result)) {
          const result1 = KeyboardManagerUtils.dismissGlobalKeyboard();
          ActionSheetActionCreatorsDefault.hideAllActionSheets();
          openConjureProject.openConjureProject(result, project.id);
        }
      }
      openConjureHomeScreenDefault(project.id, { entryPoint: "project_list" });
    };
    obj18.accessibilityLabel = tmp26;
    const obj19 = { disabled: tmp15 };
    obj18.accessibilityState = obj19;
    const obj20 = { style: tmp.icon, children: null };
    const obj21 = { project, size: "card" };
    const items10 = [closure_11(tmp5(11321), obj21)];
    let tmp51Result = null;
    if (tmp17) {
      const obj22 = { style: tmp.statusBadge, children: null };
      const obj23 = { size: "small", style: tmp.statusSpinner };
      obj22.children = closure_11(tmp2(6868).ActivityIndicator, obj23);
      tmp51Result = closure_11(closure_6, obj22);
    }
    items10[1] = tmp51Result;
    obj20.children = items10;
    const items11 = [closure_12(closure_6, obj20), ,];
    const obj24 = { style: tmp.rowBody, children: null };
    let str6 = "text-default";
    if (tmp16) {
      str6 = "text-strong";
    }
    const obj25 = { variant: "body-md/medium", color: str6, lineClamp: 1, style: tmp.rowName, children: project.name };
    const items12 = [closure_11(tmp2(5926).Text, obj25), tmp28Result6];
    obj24.children = items12;
    items11[1] = closure_12(closure_6, obj24);
    let tmp51Result3 = null;
    if (tmp15) {
      tmp51Result3 = closure_11(tmp2(6868).ActivityIndicator, { size: "small" });
    }
    items11[2] = tmp51Result3;
    obj18.children = items11;
    const items13 = [closure_12(tmp2(9363).AnimatedPressableHighlight, obj18)];
    let tmp51Result4 = null;
    if (tmp16) {
      const obj26 = {
        style: tmp.unreadPill,
        pointerEvents: "none",
        accessibilityElementsHidden: true,
        importantForAccessibility: "no",
      };
      tmp51Result4 = closure_11(closure_6, obj26);
    }
    const obj27 = { children: null };
    items13[1] = tmp51Result4;
    obj27.children = items13;
    return closure_12(closure_6, obj27);
  }
  tmp28Result6 = closure_11(SubLabelText, { children: stringResult2 });
  tmp2Result11 = project(15184);
});
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectGroupList.tsx");

export default function ConjureProjectGroupList(query) {
  _require = undefined;
  const tmp = closure_15();
  const tmp4 = useConjureActiveProjectGroupsDefault(query.query);
  ({ active, personal, collaborating, servers } = tmp4);
  items = [ConjureProjectStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () =>
    ownedProjectsFetchState.getOwnedProjectsFetchState(),
  );
  const tmp7 = "" !== query.query.trim();
  _require = tmp7;
  if (active.length <= 0) {
    if (personal.length <= 0) {
      if (collaborating.length <= 0) {
        if (servers.length <= 0) {
          if (tmp4.hasProjects) {
            const obj2 = { style: tmp.state, children: null };
            const obj3 = { variant: "body-sm/normal", color: "text-subtle", children: null };
            const intl4 = tmp5(1114).intl;
            obj3.children = intl4.string(_modDef4499.X37fkR);
            obj2.children = closure_11(tmp5(5926).Text, obj3);
            let tmp14Result = closure_11(closure_6, obj2);
          } else if ("error" === stateFromStores) {
            const obj4 = { style: tmp.state, children: null };
            const obj5 = { variant: "body-sm/normal", color: "text-muted", children: null };
            const intl2 = tmp5(1114).intl;
            obj5.children = intl2.string(_modDef4499.DJAPMO);
            const items1 = [closure_11(tmp5(5926).Text, obj5)];
            const obj6 = { variant: "secondary", size: "sm", text: null, onPress: null };
            const intl3 = tmp5(1114).intl;
            obj6.text = intl3.string(_modDef4499["WFJ/vb"]);
            obj6.onPress = function onPress() {
              return forceExpanded(dependencyMap[38]).listMyProjects();
            };
            items1[1] = closure_11(tmp5(5940).Button, obj6);
            obj4.children = items1;
            tmp14Result = closure_12(closure_6, obj4);
          } else {
            if ("success" !== stateFromStores) {
              const obj7 = { style: tmp.state, children: closure_11(tmp5(6868).ActivityIndicator, {}) };
              let obj8 = obj7;
            } else {
              obj8 = { style: tmp.state, children: null };
              const obj9 = { variant: "body-sm/normal", color: "text-subtle", children: null };
              const intl = tmp5(1114).intl;
              obj9.children = intl.string(_modDef4499["9/5sLV"]);
              obj8.children = closure_11(tmp5(5926).Text, obj9);
            }
            tmp14Result = closure_11(closure_6, obj8);
          }
        }
        return tmp14Result;
      }
    }
  }
  let tmp16 = null;
  if (active.length > 0) {
    const obj10 = { projects: active };
    tmp16 = closure_11(ActiveProjectsGroup, obj10);
  }
  const items2 = [tmp16, , ,];
  let tmp19 = null;
  if (personal.length > 0) {
    const obj11 = {
      groupKey: tmp5(15185).CONJURE_PERSONAL_GROUP_KEY,
      title: null,
      icon: null,
      projects: null,
      forceExpanded: null,
    };
    const intl5 = tmp5(1114).intl;
    obj11.title = intl5.string(_modDef4499.w9wAEy);
    const obj12 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    obj11.icon = closure_11(tmp5(11280).UserIcon, obj12);
    obj11.projects = personal;
    obj11.forceExpanded = tmp7;
    tmp19 = closure_11(ProjectGroup, obj11);
  }
  items2[1] = tmp19;
  let tmp22 = null;
  if (collaborating.length > 0) {
    const obj13 = {
      groupKey: tmp5(15185).CONJURE_COLLABORATING_GROUP_KEY,
      title: null,
      icon: null,
      projects: null,
      forceExpanded: null,
    };
    const intl6 = tmp5(1114).intl;
    obj13.title = intl6.string(_modDef4499.dOfCq0);
    const obj14 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    obj13.icon = closure_11(tmp5(6980).GroupIcon, obj14);
    obj13.projects = collaborating;
    obj13.forceExpanded = tmp7;
    tmp22 = closure_11(ProjectGroup, obj13);
  }
  const obj15 = { children: null };
  items2[2] = tmp22;
  items2[3] = servers.map((guildId) =>
    closure_2_11(
      ServerProjectGroup,
      { guildId: guildId.guildId, projects: guildId.projects, forceExpanded },
      guildId.guildId,
    ),
  );
  obj15.children = items2;
  tmp14Result = closure_12(closure_13, obj15);
  const obj = require("initialize");
}
