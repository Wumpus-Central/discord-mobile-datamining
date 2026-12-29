// discord_app/modules/conjure/app_channel/native/ConjureAppChannelSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import UserUtils from "../../../../utils/UserUtils.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import useChannelNameDefault from "../../../channel/useChannelName.tsx";
import TableRowGroup from "../../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import ChannelSettingsActionCreatorsDefault from "../../../../actions/ChannelSettingsActionCreators.tsx";
import instant_invite_InstantInviteUtils from "../../../instant_invite/native/InstantInviteUtils.tsx";
import ConjureRemixSheet from "../../remix/native/ConjureRemixSheet.tsx";
import openConjureHomeScreenDefault from "../../home/native/openConjureHomeScreen.tsx";
import AppChannelIconDefault from "../../../app_channels/native/AppChannelIcon.tsx";
import openConjureAppChannelSheet from "openConjureAppChannelSheet.tsx";
import AnimatedPressableOpacityDefault from "../../shared/native/AnimatedPressableOpacity.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelMemberCountStore from "../../../channel/ChannelMemberCountStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import PermissionStore from "../../../../stores/PermissionStore.tsx";

const ConjureRemixSheetDefault = ConjureRemixSheet;

require = fn;
function AppMenuGroup(children) {
  return closure_1_11(View, {
    style: closure_14().group,
    children: closure_1_11(TableRowGroup.TableRowGroup, { hasIcons: true, children: children.children }),
  });
}
function CreatorBylineLink(arg0) {
  ({ userId: require, label } = arg0);
  const obj = {
    style: closure_14().text,
    hitSlop: null,
    accessibilityRole: "button",
    accessibilityLabel: null,
    onPress: null,
    children: null,
  };
  const tmp = closure_14();
  obj.hitSlop = nativeDefault.space.PX_12;
  obj.accessibilityLabel = label;
  obj.onPress = function onPress() {
    const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    showUserProfileActionSheetDefault({ userId });
  };
  obj.children = closure_11(Text_Text.Text, {
    variant: "body-sm/normal",
    color: "text-subtle",
    lineClamp: 1,
    children: label,
  });
  return closure_11(AnimatedPressableOpacityDefault, obj);
}
function CreatorByline(arg0) {
  ({ creator, originalCreator } = arg0);
  if (originalCreator === undefined) {
    originalCreator = null;
  }
  const tmp = closure_14();
  if (null == creator) {
    const obj2 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: null };
    const intl4 = util.intl;
    obj2.children = intl4.string(_modDef4499.BUJbp3);
    let tmp7 = closure_1_11(Text_Text.Text, obj2);
  } else if (null != originalCreator) {
    const obj4 = {
      direction: "horizontal",
      align: "center",
      spacing: nativeDefault.space.PX_8,
      style: tmp.text,
      children: null,
    };
    const obj5 = { userId: creator.id, label: null };
    const intl2 = util.intl;
    const obj6 = { name: UserUtils.getName(creator) };
    obj5.label = intl2.formatToPlainString(_modDef4499.O3UUmm, obj6);
    items = [closure_1_11(CreatorBylineLink, obj5), ,];
    const obj8 = { style: tmp.dot };
    items[1] = closure_1_11(View, obj8);
    const obj9 = { userId: originalCreator.id, label: null };
    const intl3 = util.intl;
    const obj10 = { name: null };
    obj10.name = UserUtils.getName(originalCreator);
    obj9.label = intl3.formatToPlainString(_modDef4499.Lx1r08, obj10);
    items[2] = closure_1_11(CreatorBylineLink, obj9);
    obj4.children = items;
    tmp7 = application_id(Stack_Stack.Stack, obj4);
  } else {
    const obj = { userId: creator.id, label: null };
    const intl = util.intl;
    const obj12 = { name: UserUtils.getName(creator) };
    obj.label = intl.formatToPlainString(_modDef4499.ThorDA, obj12);
    tmp7 = closure_1_11(CreatorBylineLink, obj);
  }
  return tmp7;
}
function ConjureAppChannelSheetHeader(arg0) {
  ({ application, originalCreator } = arg0);
  ({ channel, creator } = arg0);
  if (originalCreator === undefined) {
    originalCreator = null;
  }
  const tmp = closure_14();
  const obj = { spacing: nativeDefault.space.PX_16, align: "flex-start", children: null };
  let tmp7 = null;
  if (null != application) {
    const obj2 = { application, variant: "sheet" };
    tmp7 = closure_1_11(AppChannelIconDefault, obj2);
  }
  items = [tmp7];
  const obj3 = { spacing: nativeDefault.space.PX_4, children: null };
  const items1 = [
    closure_1_11(Text_Text.Heading, {
      variant: "heading-lg/semibold",
      color: "text-default",
      lineClamp: 1,
      children: useChannelNameDefault(channel),
    }),
  ];
  const obj4 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_8, children: null };
  let tmp5Result = null;
  if (null != application) {
    const obj5 = { children: null };
    const obj6 = {
      variant: "body-sm/normal",
      color: "text-subtle",
      lineClamp: 1,
      style: tmp.text,
      children: application.name,
    };
    const items2 = [closure_1_11(Text_Text.Text, obj6)];
    const obj7 = { style: tmp.dot };
    items2[1] = closure_1_11(View, obj7);
    obj5.children = items2;
    tmp5Result = application_id(state, obj5);
  }
  const items3 = [tmp5Result, closure_1_11(CreatorByline, { creator, originalCreator })];
  obj4.children = items3;
  items1[1] = application_id(Stack_Stack.Stack, obj4);
  obj3.children = items1;
  items[1] = application_id(Stack_Stack.Stack, obj3);
  obj.children = items;
  return application_id(Stack_Stack.Stack, obj);
}
function ConjureAppChannelSheetContent(channel) {
  channel = channel.channel;
  let remixProject;
  noop = undefined;
  let canManageChannel;
  let guild_id = channel.guild_id;
  if (guild_id == null) {
    guild_id = null;
  }
  let tmp2 = channel;
  const tmp3 = remixProject;
  const appChannelAppActions = channel(remixProject[20]).useAppChannelAppActions(channel);
  let obj = channel(remixProject[20]);
  const appChannelApplication = channel(remixProject[21]).useAppChannelApplication(channel);
  let conjureProjectId;
  let obj2 = channel(remixProject[21]);
  if (appChannelApplication != null) {
    conjureProjectId = appChannelApplication.conjureProjectId;
  }
  const tmp7Result = guild_id(remixProject[22])(appChannelApplication, guild_id, null != conjureProjectId);
  remixProject = tmp7Result.remixProject;
  ({ creator, originalCreator } = tmp7Result);
  const tmp7 = guild_id(remixProject[22]);
  const isConjureMobileEnabled = tmp2(tmp3[23]).useIsConjureMobileEnabled(
    null != remixProject,
    "ConjureAppChannelSheet",
  );
  const tmp11 = guild_id(tmp3[24])(channel);
  noop = tmp11;
  const tmp2Result = tmp2(tmp3[23]);
  const isConjureMobileEnabled1 = tmp2(tmp3[23]).useIsConjureMobileEnabled(null != tmp11, "ConjureAppChannelSheet");
  const tmp2Result4 = tmp2(tmp3[23]);
  items = [PermissionStore];
  const items1 = [channel];
  const stateFromStoresObject = tmp2(tmp3[25]).useStateFromStoresObject(
    items,
    () => ({
      canManageChannel: PermissionStore.can(constants2.MANAGE_CHANNELS, channel),
      canInvite: PermissionStore.can(constants2.CREATE_INSTANT_INVITE, channel),
    }),
    items1,
  );
  canManageChannel = stateFromStoresObject.canManageChannel;
  const tmp2Result5 = tmp2(tmp3[25]);
  const items2 = [ChannelMemberCountStore];
  const items3 = [channel.id];
  const stateFromStores = tmp2(tmp3[25]).useStateFromStores(
    items2,
    () => ChannelMemberCountStore.getMemberCount(channel.id).total,
    items3,
  );
  const items4 = [guild_id, channel.id];
  const effect = noop.useEffect(() => {
    if (null != guild_id) {
      const count = ChannelMemberCountStore.requestCount(tmp, channel.id);
    }
  }, items4);
  const launch = appChannelAppActions.launch;
  closure_129_0 = launch;
  const items5 = [launch];
  const memo = noop.useMemo(() => {
    let fn = null;
    if (null != channel) {
      fn = () => {
        const result = channel(remixProject[11]).closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  }, items5);
  const reload = appChannelAppActions.reload;
  closure_130_0 = reload;
  const items6 = [reload];
  const memo1 = noop.useMemo(() => {
    let fn = null;
    if (null != channel) {
      fn = () => {
        const result = channel(remixProject[11]).closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  }, items6);
  const stop = appChannelAppActions.stop;
  closure_131_0 = stop;
  const items7 = [stop];
  const memo2 = noop.useMemo(() => {
    let fn = null;
    if (null != channel) {
      fn = () => {
        const result = channel(remixProject[11]).closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  }, items7);
  const appInfo = appChannelAppActions.appInfo;
  closure_132_0 = appInfo;
  const items8 = [appInfo];
  const memo3 = noop.useMemo(() => {
    let fn = null;
    if (null != channel) {
      fn = () => {
        const result = channel(remixProject[11]).closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  }, items8);
  const devicePermissions = appChannelAppActions.devicePermissions;
  closure_133_0 = devicePermissions;
  const items9 = [devicePermissions];
  const memo4 = noop.useMemo(() => {
    let fn = null;
    if (null != channel) {
      fn = () => {
        const result = channel(remixProject[11]).closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  }, items9);
  const report = appChannelAppActions.report;
  closure_134_0 = report;
  const items10 = [report];
  const memo5 = noop.useMemo(() => {
    let fn = null;
    if (null != channel) {
      fn = () => {
        const result = channel(remixProject[11]).closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  }, items10);
  const items11 = [guild_id, remixProject];
  const items12 = [tmp11];
  const callback = noop.useCallback(() => {
    let tmp2 = null != remixProject;
    if (tmp2) {
      tmp2 = null != guild_id;
    }
    if (tmp2) {
      const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
      const obj3 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: null };
      const obj4 = {
        project: remixProject,
        currentGuildId: guild_id,
        onRemixed(arg0) {
          return guild_id(remixProject[28])(arg0, { entryPoint: "remix" });
        },
      };
      obj3.content = closure_2_11(ConjureRemixSheetDefault, obj4);
      ActionSheetActionCreators.showActionSheet(obj3);
    }
  }, items11);
  const items13 = [canManageChannel, channel.id];
  const callback1 = noop.useCallback(() => {
    if (null != closure_3) {
      const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
      openConjureHomeScreenDefault(tmp.id, { entryPoint: "app_channel" });
    }
  }, items12);
  const items14 = [channel.id];
  const callback2 = noop.useCallback(() => {
    const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    ChannelSettingsActionCreatorsDefault.setSection(canManageChannel ? React5.OVERVIEW : React5.NOTIFICATIONS);
    ChannelSettingsActionCreatorsDefault.open(channel.id);
    const tmp3Result = ChannelSettingsActionCreatorsDefault;
  }, items13);
  const items15 = [channel];
  const callback3 = noop.useCallback(() => {
    const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    const result1 = openConjureAppChannelSheet.openConjureAppChannelMembersSheet(channel.id);
  }, items14);
  let tmp27 = isConjureMobileEnabled;
  const callback4 = noop.useCallback(() => {
    const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    const result1 = instant_invite_InstantInviteUtils.showInstantInviteActionSheet(channel, {
      source: constants.CONTEXT_MENU,
    });
  }, items15);
  if (isConjureMobileEnabled) {
    tmp27 = null != remixProject;
  }
  if (tmp27) {
    tmp27 = null != guild_id;
  }
  let tmp28 = isConjureMobileEnabled1;
  if (isConjureMobileEnabled1) {
    tmp28 = null != tmp11;
  }
  if (tmp28) {
    tmp28 = null != guild_id;
  }
  const items16 = [
    closure_11(ConjureAppChannelSheetHeader, { channel, application: appChannelApplication, creator, originalCreator }),
    ,
    ,
    ,
  ];
  if (null == memo) {
    if (null == memo1) {
      if (null == memo2) {
        if (!tmp28) {
          let tmp29Result = null;
        }
        items16[1] = tmp29Result;
        let tmp31Result = null;
        if (null != memo3) {
          let obj3 = { onPress: memo3, icon: null, label: null };
          let obj4 = { IconComponent: tmp2(tmp3[39]).CircleInformationIcon };
          obj3.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj4);
          const intl6 = tmp2(tmp3[14]).intl;
          obj3.label = intl6.string(tmp2(tmp3[14]).t.Sh2z9g);
          tmp31Result = closure_11(tmp2(tmp3[31]).TableRow, obj3);
        }
        const items17 = [tmp31Result, ,];
        const obj5 = { onPress: callback2, icon: null, label: null, trailing: null };
        if (canManageChannel) {
          let ChannelNotificationIcon = tmp2(tmp3[40]).SettingsIcon;
        } else {
          ChannelNotificationIcon = tmp2(tmp3[41]).ChannelNotificationIcon;
        }
        const obj6 = { IconComponent: ChannelNotificationIcon };
        obj5.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj6);
        const intl7 = tmp2(tmp3[14]).intl;
        const t = tmp2(tmp3[14]).t;
        obj5.label = intl7.string(canManageChannel ? t.XPDhcc : t.h850Ss);
        obj5.trailing = closure_11(tmp2(tmp3[37]).TableRowArrow, {});
        items17[1] = closure_11(tmp2(tmp3[31]).TableRow, obj5);
        let tmp31Result9 = null;
        if (null != memo4) {
          const obj7 = { onPress: memo4, icon: null, label: null, trailing: null };
          const obj8 = { IconComponent: tmp2(tmp3[42]).ShieldIcon };
          obj7.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj8);
          const intl8 = tmp2(tmp3[14]).intl;
          obj7.label = intl8.string(tmp6(tmp3[15]).wum6n2);
          obj7.trailing = closure_11(tmp2(tmp3[37]).TableRowArrow, {});
          tmp31Result9 = closure_11(tmp2(tmp3[31]).TableRow, obj7);
        }
        const obj9 = { children: null };
        items17[2] = tmp31Result9;
        obj9.children = items17;
        items16[2] = closure_12(AppMenuGroup, obj9);
        const obj10 = { onPress: callback3, icon: null, label: null, trailing: null };
        const obj11 = { IconComponent: tmp2(tmp3[43]).GroupIcon };
        obj10.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj11);
        if (null != stateFromStores) {
          const intl10 = tmp2(tmp3[14]).intl;
          const obj12 = { count: stateFromStores };
          let formatToPlainStringResult = intl10.formatToPlainString(tmp2(tmp3[14]).t.AWmdd9, obj12);
        } else {
          const intl9 = tmp2(tmp3[14]).intl;
          formatToPlainStringResult = intl9.string(tmp2(tmp3[14]).t.x87QCk);
        }
        obj10.label = formatToPlainStringResult;
        obj10.trailing = closure_11(tmp2(tmp3[37]).TableRowArrow, {});
        const items18 = [closure_11(tmp2(tmp3[31]).TableRow, obj10)];
        let tmp31Result10 = null;
        if (stateFromStoresObject.canInvite) {
          const obj13 = { onPress: callback4, icon: null, label: null, trailing: null };
          const obj14 = { IconComponent: tmp2(tmp3[44]).GroupPlusIcon };
          obj13.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj14);
          const intl11 = tmp2(tmp3[14]).intl;
          obj13.label = intl11.string(tmp2(tmp3[14]).t["f1+QIK"]);
          obj13.trailing = closure_11(tmp2(tmp3[37]).TableRowArrow, {});
          tmp31Result10 = closure_11(tmp2(tmp3[31]).TableRow, obj13);
        }
        const obj15 = { children: null };
        items18[1] = tmp31Result10;
        obj15.children = items18;
        items16[3] = closure_12(AppMenuGroup, obj15);
        let tmp31Result11 = null;
        if (null != memo5) {
          const obj16 = { children: null };
          const obj17 = { onPress: memo5, variant: "danger", icon: null, label: null };
          const obj18 = { IconComponent: tmp2(tmp3[45]).FlagIcon, variant: "danger" };
          obj17.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj18);
          const intl12 = tmp2(tmp3[14]).intl;
          obj17.label = intl12.string(tmp2(tmp3[14]).t.NgA5vp);
          obj16.children = closure_11(tmp2(tmp3[31]).TableRow, obj17);
          tmp31Result11 = closure_11(AppMenuGroup, obj16);
        }
        const obj19 = { children: null };
        items16[4] = tmp31Result11;
        obj19.children = items16;
        return closure_12(closure_13, obj19);
      }
    }
  }
  let tmp31Result12 = null;
  if (null != memo) {
    const obj20 = { onPress: memo, icon: null, label: null };
    const obj21 = { IconComponent: tmp2(tmp3[33]).PlayIcon };
    obj20.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj21);
    const intl = tmp2(tmp3[14]).intl;
    obj20.label = intl.string(tmp2(tmp3[14]).t.PPYvuv);
    tmp31Result12 = closure_11(tmp2(tmp3[31]).TableRow, obj20);
  }
  const items19 = [tmp31Result12, , , ,];
  let tmp31Result13 = null;
  if (null != memo1) {
    const obj22 = { onPress: memo1, icon: null, label: null };
    const obj23 = { IconComponent: tmp2(tmp3[34]).RefreshIcon };
    obj22.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj23);
    const intl2 = tmp2(tmp3[14]).intl;
    obj22.label = intl2.string(tmp2(tmp3[14]).t.kHie4V);
    tmp31Result13 = closure_11(tmp2(tmp3[31]).TableRow, obj22);
  }
  items19[1] = tmp31Result13;
  let tmp31Result14 = null;
  if (null != memo2) {
    const obj24 = { onPress: memo2, icon: null, label: null };
    const obj25 = { IconComponent: tmp2(tmp3[35]).StopIcon };
    obj24.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj25);
    const intl3 = tmp2(tmp3[14]).intl;
    obj24.label = intl3.string(tmp2(tmp3[14]).t.wP5B4S);
    tmp31Result14 = closure_11(tmp2(tmp3[31]).TableRow, obj24);
  }
  items19[2] = tmp31Result14;
  let tmp31Result15 = null;
  if (tmp28) {
    const obj26 = { onPress: callback1, icon: null, label: null, trailing: null };
    const obj27 = { IconComponent: tmp2(tmp3[36]).MagicWandIcon };
    obj26.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj27);
    const intl4 = tmp2(tmp3[14]).intl;
    obj26.label = intl4.string(tmp6(tmp3[15]).jMMrDM);
    obj26.trailing = closure_11(tmp2(tmp3[37]).TableRowArrow, {});
    tmp31Result15 = closure_11(tmp2(tmp3[31]).TableRow, obj26);
  }
  items19[3] = tmp31Result15;
  let tmp31Result16 = null;
  if (tmp27) {
    const obj28 = { onPress: callback, icon: null, label: null };
    const obj29 = { IconComponent: tmp2(tmp3[38]).PaperPlusIcon };
    obj28.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj29);
    const intl5 = tmp2(tmp3[14]).intl;
    obj28.label = intl5.string(tmp6(tmp3[15]).XWgAfc);
    tmp31Result16 = closure_11(tmp2(tmp3[31]).TableRow, obj28);
  }
  items19[4] = tmp31Result16;
  tmp29Result = closure_12(AppMenuGroup, { children: items19 });
  const tmp2Result6 = tmp2(tmp3[25]);
}
const View = fn(17).View;
const Constants = fn(1071);
({ ChannelSettingsSections: closure_8, InstantInviteSources: closure_9, Permissions: closure_10 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12, Fragment: map1 } = jsxProd);
const createStyles = fn(5398);
let obj = {
  sheet: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
  content: null,
  group: null,
  text: null,
  dot: null,
};
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.content = { paddingVertical: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_24 };
let obj4 = { paddingVertical: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_24 };
obj.group = { borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
obj.text = { flexShrink: 1 };
let size = {
  width: nativeDefault.space.PX_4,
  height: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.TEXT_SUBTLE,
};
obj.dot = size;
let closure_14 = createStyles.createStyles(obj);
let obj5 = { borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureAppChannelSheet.tsx");

export default noop.memo(function ConjureAppChannelSheet(channelId) {
  channelId = channelId.channelId;
  const tmp = closure_14();
  items = [ChannelStore];
  const items1 = [channelId];
  const stateFromStores = channelId(504).useStateFromStores(items, () => ChannelStore.getChannel(channelId), items1);
  const items2 = [stateFromStores];
  const effect = noop.useEffect(() => {
    if (null == stateFromStores) {
      const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    }
  }, items2);
  let tmp6 = null;
  if (null != stateFromStores) {
    const obj2 = { startExpanded: true, scrollable: true, backgroundStyles: tmp.sheet, children: null };
    const obj3 = { children: null };
    const obj4 = { bottom: true, style: tmp.content, children: null };
    const obj5 = { spacing: stateFromStores(575).space.PX_24, children: null };
    const obj6 = { channel: stateFromStores };
    obj5.children = closure_11(ConjureAppChannelSheetContent, obj6);
    obj4.children = closure_11(tmp2(5925).Stack, obj5);
    obj3.children = closure_11(tmp2(7791).SafeAreaPaddingView, obj4);
    obj2.children = closure_11(tmp2(7162).BottomSheetScrollView, obj3);
    tmp6 = closure_11(tmp2(7819).BottomSheet, obj2);
  }
  return tmp6;
});
