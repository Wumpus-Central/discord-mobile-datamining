// discord_app/modules/conjure/app_channel/native/ConjureAppChannelSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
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
function CreatorByline(creator) {
  creator = creator.creator;
  const tmp = closure_14();
  if (null == creator) {
    const obj = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: null };
    const intl = creator(1114).intl;
    obj.children = intl.string(_modDef4499.BUJbp3);
    return closure_11(creator(5925).Text, obj);
  } else {
    const intl2 = creator(1114).intl;
    const obj2 = { name: creator(5598).getName(creator) };
    const formatToPlainStringResult = intl2.formatToPlainString(_modDef4499.ThorDA, obj2);
    const obj4 = {
      style: tmp.text,
      hitSlop: null,
      accessibilityRole: "button",
      accessibilityLabel: null,
      onPress: null,
      children: null,
    };
    const obj3 = creator(5598);
    obj4.hitSlop = nativeDefault.space.PX_12;
    obj4.accessibilityLabel = formatToPlainStringResult;
    obj4.onPress = function onPress() {
      const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
      showUserProfileActionSheetDefault({ userId: creator.id });
    };
    const obj5 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, children: formatToPlainStringResult };
    obj4.children = closure_11(creator(5925).Text, obj5);
    return closure_11(AnimatedPressableOpacityDefault, obj4);
  }
}
function ConjureAppChannelSheetHeader(application) {
  application = application.application;
  ({ channel, creator } = application);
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
    tmp5Result = state(application_id, obj5);
  }
  const items3 = [tmp5Result, closure_1_11(CreatorByline, { creator })];
  obj4.children = items3;
  items1[1] = state(Stack_Stack.Stack, obj4);
  obj3.children = items1;
  items[1] = state(Stack_Stack.Stack, obj3);
  obj.children = items;
  return state(Stack_Stack.Stack, obj);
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
  const reload = appChannelAppActions.reload;
  closure_129_0 = reload;
  const items5 = [reload];
  const memo = noop.useMemo(() => {
    let fn = null;
    if (null != channel) {
      fn = () => {
        const result = channel(remixProject[15]).closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  }, items5);
  const close = appChannelAppActions.close;
  closure_130_0 = close;
  const items6 = [close];
  const memo1 = noop.useMemo(() => {
    let fn = null;
    if (null != channel) {
      fn = () => {
        const result = channel(remixProject[15]).closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  }, items6);
  const appInfo = appChannelAppActions.appInfo;
  closure_131_0 = appInfo;
  const items7 = [appInfo];
  const memo2 = noop.useMemo(() => {
    let fn = null;
    if (null != channel) {
      fn = () => {
        const result = channel(remixProject[15]).closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  }, items7);
  const devicePermissions = appChannelAppActions.devicePermissions;
  closure_132_0 = devicePermissions;
  const items8 = [devicePermissions];
  const memo3 = noop.useMemo(() => {
    let fn = null;
    if (null != channel) {
      fn = () => {
        const result = channel(remixProject[15]).closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  }, items8);
  const report = appChannelAppActions.report;
  closure_133_0 = report;
  const items9 = [report];
  const memo4 = noop.useMemo(() => {
    let fn = null;
    if (null != channel) {
      fn = () => {
        const result = channel(remixProject[15]).closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  }, items9);
  const items10 = [guild_id, remixProject];
  const items11 = [tmp11];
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
  }, items10);
  const items12 = [canManageChannel, channel.id];
  const callback1 = noop.useCallback(() => {
    if (null != closure_3) {
      const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
      openConjureHomeScreenDefault(tmp.id, { entryPoint: "app_channel" });
    }
  }, items11);
  const items13 = [channel.id];
  const callback2 = noop.useCallback(() => {
    const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    ChannelSettingsActionCreatorsDefault.setSection(canManageChannel ? React5.OVERVIEW : React5.NOTIFICATIONS);
    ChannelSettingsActionCreatorsDefault.open(channel.id);
    const tmp3Result = ChannelSettingsActionCreatorsDefault;
  }, items12);
  const items14 = [channel];
  const callback3 = noop.useCallback(() => {
    const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    const result1 = openConjureAppChannelSheet.openConjureAppChannelMembersSheet(channel.id);
  }, items13);
  const callback4 = noop.useCallback(() => {
    const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    const result1 = instant_invite_InstantInviteUtils.showInstantInviteActionSheet(channel, {
      source: constants.CONTEXT_MENU,
    });
  }, items14);
  const children = [
    closure_11(ConjureAppChannelSheetHeader, {
      channel,
      application: appChannelApplication,
      creator: tmp7Result.creator,
    }),
    ,
    ,
    ,
  ];
  if (null != memo) {
    let tmp28Result = null;
    if (null != memo) {
      let obj3 = { onPress: memo, icon: null, label: null };
      let obj4 = { IconComponent: tmp2(tmp3[33]).RefreshIcon };
      obj3.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj4);
      const intl = tmp2(tmp3[11]).intl;
      obj3.label = intl.string(tmp2(tmp3[11]).t.kHie4V);
      tmp28Result = closure_11(tmp2(tmp3[31]).TableRow, obj3);
    }
    const items16 = [tmp28Result];
    let tmp28Result8 = null;
    if (null != memo1) {
      const obj5 = { onPress: memo1, icon: null, label: null };
      const obj6 = { IconComponent: tmp2(tmp3[34]).DoorExitIcon };
      obj5.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj6);
      const intl2 = tmp2(tmp3[11]).intl;
      obj5.label = intl2.string(tmp2(tmp3[11]).t.VkMnR2);
      tmp28Result8 = closure_11(tmp2(tmp3[31]).TableRow, obj5);
    }
    const obj7 = { children: null };
    items16[1] = tmp28Result8;
    obj7.children = items16;
    let tmp26Result = closure_13(AppMenuGroup, obj7);
  } else {
    tmp26Result = null;
  }
  children[1] = tmp26Result;
  let tmp28Result9 = null;
  if (isConjureMobileEnabled1) {
    tmp28Result9 = null;
    if (null != tmp11) {
      tmp28Result9 = null;
      if (null != guild_id) {
        const obj8 = { onPress: callback1, icon: null, label: null, trailing: null };
        const obj9 = { IconComponent: tmp2(tmp3[35]).MagicWandIcon };
        obj8.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj9);
        const intl3 = tmp2(tmp3[11]).intl;
        obj8.label = intl3.string(tmp6(tmp3[12]).jMMrDM);
        obj8.trailing = closure_11(tmp2(tmp3[36]).TableRowArrow, {});
        tmp28Result9 = closure_11(tmp2(tmp3[31]).TableRow, obj8);
      }
    }
  }
  const items17 = [tmp28Result9, , , ,];
  let tmp28Result10 = null;
  if (isConjureMobileEnabled) {
    tmp28Result10 = null;
    if (null != remixProject) {
      tmp28Result10 = null;
      if (null != guild_id) {
        const obj10 = { onPress: callback, icon: null, label: null };
        const obj11 = { IconComponent: tmp2(tmp3[37]).PaperPlusIcon };
        obj10.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj11);
        const intl4 = tmp2(tmp3[11]).intl;
        obj10.label = intl4.string(tmp6(tmp3[12]).XWgAfc);
        tmp28Result10 = closure_11(tmp2(tmp3[31]).TableRow, obj10);
      }
    }
  }
  items17[1] = tmp28Result10;
  let tmp28Result11 = null;
  if (null != memo2) {
    const obj12 = { onPress: memo2, icon: null, label: null };
    const obj13 = { IconComponent: tmp2(tmp3[38]).CircleInformationIcon };
    obj12.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj13);
    const intl5 = tmp2(tmp3[11]).intl;
    obj12.label = intl5.string(tmp2(tmp3[11]).t.Sh2z9g);
    tmp28Result11 = closure_11(tmp2(tmp3[31]).TableRow, obj12);
  }
  items17[2] = tmp28Result11;
  const obj14 = { onPress: callback2, icon: null, label: null, trailing: null };
  if (canManageChannel) {
    let ChannelNotificationIcon = tmp2(tmp3[39]).SettingsIcon;
  } else {
    ChannelNotificationIcon = tmp2(tmp3[40]).ChannelNotificationIcon;
  }
  obj14.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, { IconComponent: ChannelNotificationIcon });
  const intl6 = tmp2(tmp3[11]).intl;
  const t = tmp2(tmp3[11]).t;
  obj14.label = intl6.string(canManageChannel ? t.XPDhcc : t.h850Ss);
  obj14.trailing = closure_11(tmp2(tmp3[36]).TableRowArrow, {});
  items17[3] = closure_11(tmp2(tmp3[31]).TableRow, obj14);
  let tmp28Result12 = null;
  if (null != memo3) {
    const obj15 = { onPress: memo3, icon: null, label: null, trailing: null };
    const obj16 = { IconComponent: tmp2(tmp3[41]).ShieldIcon };
    obj15.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj16);
    const intl7 = tmp2(tmp3[11]).intl;
    obj15.label = intl7.string(tmp6(tmp3[12]).wum6n2);
    obj15.trailing = closure_11(tmp2(tmp3[36]).TableRowArrow, {});
    tmp28Result12 = closure_11(tmp2(tmp3[31]).TableRow, obj15);
  }
  items17[4] = tmp28Result12;
  children[2] = closure_13(AppMenuGroup, { children: items17 });
  const obj17 = { onPress: callback3, icon: null, label: null, trailing: null };
  const tmp2Result6 = tmp2(tmp3[25]);
  obj17.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, { IconComponent: tmp2(tmp3[42]).GroupIcon });
  if (null != stateFromStores) {
    const intl9 = tmp2(tmp3[11]).intl;
    const obj19 = { count: stateFromStores };
    let formatToPlainStringResult = intl9.formatToPlainString(tmp2(tmp3[11]).t.AWmdd9, obj19);
  } else {
    const intl8 = tmp2(tmp3[11]).intl;
    formatToPlainStringResult = intl8.string(tmp2(tmp3[11]).t.x87QCk);
  }
  obj17.label = formatToPlainStringResult;
  obj17.trailing = closure_11(tmp2(tmp3[36]).TableRowArrow, {});
  const items18 = [closure_11(tmp2(tmp3[31]).TableRow, obj17)];
  let tmp28Result13 = null;
  if (stateFromStoresObject.canInvite) {
    const obj20 = { onPress: callback4, icon: null, label: null, trailing: null };
    const obj21 = { IconComponent: tmp2(tmp3[43]).GroupPlusIcon };
    obj20.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj21);
    const intl10 = tmp2(tmp3[11]).intl;
    obj20.label = intl10.string(tmp2(tmp3[11]).t["f1+QIK"]);
    obj20.trailing = closure_11(tmp2(tmp3[36]).TableRowArrow, {});
    tmp28Result13 = closure_11(tmp2(tmp3[31]).TableRow, obj20);
  }
  items18[1] = tmp28Result13;
  children[3] = closure_13(AppMenuGroup, { children: items18 });
  let tmp28Result14 = null;
  if (null != memo4) {
    const obj22 = { children: null };
    const obj23 = { onPress: memo4, variant: "danger", icon: null, label: null };
    const obj24 = { IconComponent: tmp2(tmp3[44]).FlagIcon, variant: "danger" };
    obj23.icon = closure_11(tmp2(tmp3[32]).TableRowIcon, obj24);
    const intl11 = tmp2(tmp3[11]).intl;
    obj23.label = intl11.string(tmp2(tmp3[11]).t.NgA5vp);
    obj22.children = closure_11(tmp2(tmp3[31]).TableRow, obj23);
    tmp28Result14 = closure_11(AppMenuGroup, obj22);
  }
  children[4] = tmp28Result14;
  return closure_13(closure_12, { children });
}
const View = fn(17).View;
const Constants = fn(1071);
({ ChannelSettingsSections: closure_8, InstantInviteSources: closure_9, Permissions: closure_10 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_11, Fragment: closure_12, jsxs: map1 } = jsxProd);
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
    obj4.children = closure_11(tmp2(5924).Stack, obj5);
    obj3.children = closure_11(tmp2(7790).SafeAreaPaddingView, obj4);
    obj2.children = closure_11(tmp2(7161).BottomSheetScrollView, obj3);
    tmp6 = closure_11(tmp2(7818).BottomSheet, obj2);
  }
  return tmp6;
});
