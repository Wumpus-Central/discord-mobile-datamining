// discord_app/modules/conjure/app_channel/native/ConjureAppChannelSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import useChannelNameDefault from "../../../channel/useChannelName.tsx";
import TableRowGroup from "../../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import conjureDMAppChannel from "../conjureDMAppChannel.tsx";
import ChannelSettingsActionCreatorsDefault from "../../../../actions/ChannelSettingsActionCreators.tsx";
import openChannelSecondaryViewChatDefault from "../../../app_channels/native/openChannelSecondaryViewChat.tsx";
import instant_invite_InstantInviteUtils from "../../../instant_invite/native/InstantInviteUtils.tsx";
import ConjureRemixSheet from "../../remix/native/ConjureRemixSheet.tsx";
import pinConjureApp from "../../rail/native/pinConjureApp.tsx";
import openConjureHomeScreenDefault from "../../home/native/openConjureHomeScreen.tsx";
import ConjureSettingsSheet from "../../settings/native/ConjureSettingsSheet.tsx";
import openConjureContextualComposerDefault from "../../contextual_composer/native/openConjureContextualComposer.tsx";
import AppChannelIconDefault from "../../../app_channels/native/AppChannelIcon.tsx";
import openConjureAppChannelSheet from "openConjureAppChannelSheet.tsx";
import AnimatedPressableOpacityDefault from "../../shared/native/AnimatedPressableOpacity.tsx";
import ConjureSurfaceOrderSheet from "../../rail/native/ConjureSurfaceOrderSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelMemberCountStore from "../../../channel/ChannelMemberCountStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import PermissionStore from "../../../../stores/PermissionStore.tsx";
import ConjurePinnedAppsStore from "../../rail/ConjurePinnedAppsStore.tsx";

const ConjureRemixSheetDefault = ConjureRemixSheet;

require = fn;
function AppMenuGroup(children) {
  return gesture(View, {
    style: closure_17().group,
    children: gesture(TableRowGroup.TableRowGroup, { hasIcons: true, children: children.children }),
  });
}
function CreatorBylineLink(arg0) {
  ({ userId: require, label } = arg0);
  const obj = {
    style: closure_17().text,
    hitSlop: null,
    accessibilityRole: "button",
    accessibilityLabel: null,
    onPress: null,
    children: null,
  };
  const tmp = closure_17();
  obj.hitSlop = nativeDefault.space.PX_12;
  obj.accessibilityLabel = label;
  obj.onPress = function onPress() {
    const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    showUserProfileActionSheetDefault({ userId });
  };
  obj.children = closure_14(Text_Text.Text, {
    variant: "body-sm/normal",
    color: "text-subtle",
    lineClamp: 1,
    children: label,
  });
  return closure_14(AnimatedPressableOpacityDefault, obj);
}
function CreatorByline(creator) {
  creator = creator.creator;
  let originalCreator = creator.originalCreator;
  if (originalCreator === undefined) {
    originalCreator = null;
  }
  let guildId = creator.guildId;
  if (guildId === undefined) {
    guildId = null;
  }
  let isConjureMobileEnabled;
  let onPress;
  const tmp3 = closure_17();
  const tmp6 = guildId(isConjureMobileEnabled[15])(guildId, "ConjureAppChannelSheet");
  isConjureMobileEnabled = creator(isConjureMobileEnabled[16]).useIsConjureMobileEnabled(
    tmp6,
    "ConjureAppChannelSheet",
  );
  items = [guildId];
  onPress = onPress.useCallback(() => {
    openConjureContextualComposerDefault({ surface: "app", guildId });
  }, items);
  if (null == creator) {
    const intl = tmp7(tmp5[18]).intl;
    const stringResult = intl.string(tmp4(tmp5[19]).BUJbp3);
    if (isConjureMobileEnabled) {
      let obj2 = {
        style: tmp3.text,
        hitSlop: tmp4(tmp5[9]).space.PX_12,
        accessibilityRole: "button",
        accessibilityLabel: stringResult,
        onPress,
        children: null,
      };
      const obj3 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, children: stringResult };
      obj2.children = closure_14(tmp7(tmp5[14]).Text, obj3);
      let tmp11Result = closure_14(tmp4(tmp5[11]), obj2);
      const tmp4Result = tmp4(tmp5[11]);
    } else {
      const obj4 = {
        variant: "body-sm/normal",
        color: "text-subtle",
        lineClamp: 1,
        style: tmp3.text,
        children: stringResult,
      };
      tmp11Result = closure_14(tmp7(tmp5[14]).Text, obj4);
    }
    return tmp11Result;
  } else {
    const obj5 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp3.text, children: null };
    const intl2 = tmp7(tmp5[18]).intl;
    const obj6 = {
      conjureHook(children, arg1) {
        if (isConjureMobileEnabled) {
          const obj2 = {
            variant: "body-sm/normal",
            color: "text-subtle",
            accessibilityRole: "button",
            onPress,
            children,
          };
          let tmpResult = gesture(Text_Text.Text, obj2, arg1);
        } else {
          const obj = { children };
          tmpResult = gesture(noop.Fragment, obj, arg1);
        }
        return tmpResult;
      },
      name: null,
    };
    const obj7 = {
      variant: "body-sm/medium",
      color: "text-default",
      accessibilityRole: "link",
      onPress() {
        const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
        showUserProfileActionSheetDefault({ userId: creator.id });
      },
      children: tmp7(tmp5[20]).getName(creator),
    };
    obj6.name = closure_14(tmp7(tmp5[14]).Text, obj7, "name");
    obj5.children = intl2.format(tmp4(tmp5[19]).j0iDW9, obj6);
    const tmp15 = closure_14(tmp7(tmp5[14]).Text, obj5);
    let tmp16 = tmp15;
    if (null != originalCreator) {
      const obj8 = {
        direction: "horizontal",
        align: "center",
        spacing: tmp4(tmp5[9]).space.PX_8,
        style: tmp3.text,
        children: null,
      };
      const items1 = [tmp15, ,];
      const obj9 = { style: tmp3.dot };
      items1[1] = closure_14(View, obj9);
      const obj10 = { userId: originalCreator.id, label: null };
      const intl3 = tmp7(tmp5[18]).intl;
      const obj11 = { name: tmp7(tmp5[20]).getName(originalCreator) };
      obj10.label = intl3.formatToPlainString(tmp4(tmp5[19]).Lx1r08, obj11);
      items1[2] = closure_14(CreatorBylineLink, obj10);
      obj8.children = items1;
      tmp16 = closure_15(tmp7(tmp5[21]).Stack, obj8);
      const tmp7Result2 = tmp7(tmp5[20]);
    }
    return tmp16;
  }
  let obj = creator(isConjureMobileEnabled[16]);
}
function ConjureAppChannelSheetHeader(creator) {
  ({ channel, application, originalCreator } = creator);
  if (originalCreator === undefined) {
    originalCreator = null;
  }
  const tmp = closure_17();
  let conjureProjectId;
  if (application != null) {
    conjureProjectId = application.conjureProjectId;
  }
  const obj = { spacing: nativeDefault.space.PX_16, align: "flex-start", children: null };
  let tmp9 = null;
  if (null != application) {
    const obj2 = { application, variant: "sheet" };
    tmp9 = gesture(AppChannelIconDefault, obj2);
  }
  items = [tmp9];
  const obj3 = { spacing: nativeDefault.space.PX_4, children: null };
  const items1 = [
    gesture(Text_Text.Heading, {
      variant: "heading-lg/semibold",
      color: "text-default",
      lineClamp: 1,
      children: useChannelNameDefault(channel),
    }),
  ];
  if (null != application) {
    const obj4 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_8, children: null };
    let tmp7Result = null;
    if (null != application) {
      const obj5 = {
        variant: "body-sm/normal",
        color: "text-subtle",
        lineClamp: 1,
        style: tmp.text,
        children: application.name,
      };
      const items2 = [gesture(Text_Text.Text, obj5)];
      let tmp11Result = null;
      if (tmp6) {
        const obj6 = { style: tmp.dot };
        tmp11Result = gesture(View, obj6);
      }
      const obj7 = { children: null };
      items2[1] = tmp11Result;
      obj7.children = items2;
      tmp7Result = colors(closure_1_16, obj7);
    }
    const items3 = [tmp7Result];
    let tmp11Result2 = null;
    if (tmp6) {
      const obj8 = { creator: creator.creator, originalCreator, guildId: null };
      let guild_id = channel.guild_id;
      if (guild_id == null) {
        guild_id = null;
      }
      obj8.guildId = guild_id;
      tmp11Result2 = gesture(CreatorByline, obj8);
    }
    items3[1] = tmp11Result2;
    obj4.children = items3;
    let tmp7Result2 = colors(Stack_Stack.Stack, obj4);
  } else {
    tmp7Result2 = null;
  }
  items1[1] = tmp7Result2;
  obj3.children = items1;
  items[1] = colors(Stack_Stack.Stack, obj3);
  obj.children = items;
  return colors(Stack_Stack.Stack, obj);
}
function ConjureAppChannelSheetContent(channel) {
  channel = channel.channel;
  let remixProject;
  noop = undefined;
  let canManageChannel;
  closure_5 = undefined;
  let guild_id = channel.guild_id;
  if (guild_id == null) {
    guild_id = null;
  }
  let tmp2 = channel;
  const tmp3 = remixProject;
  const appChannelAppActions = channel(remixProject[24]).useAppChannelAppActions(channel);
  let obj = channel(remixProject[24]);
  const appChannelApplication = channel(remixProject[25]).useAppChannelApplication(channel);
  let conjureProjectId;
  let obj2 = channel(remixProject[25]);
  if (appChannelApplication != null) {
    conjureProjectId = appChannelApplication.conjureProjectId;
  }
  const tmp7Result = guild_id(remixProject[26])(appChannelApplication, guild_id, null != conjureProjectId);
  remixProject = tmp7Result.remixProject;
  ({ creator, originalCreator } = tmp7Result);
  const tmp7 = guild_id(remixProject[26]);
  const isConjureMobileEnabled = tmp2(tmp3[16]).useIsConjureMobileEnabled(
    null != remixProject,
    "ConjureAppChannelSheet",
  );
  const tmp11 = guild_id(tmp3[27])(channel);
  noop = tmp11;
  const tmp2Result = tmp2(tmp3[16]);
  const isConjureMobileEnabled1 = tmp2(tmp3[16]).useIsConjureMobileEnabled(null != tmp11, "ConjureAppChannelSheet");
  const tmp2Result9 = tmp2(tmp3[16]);
  items = [PermissionStore];
  const items1 = [channel];
  const stateFromStoresObject = tmp2(tmp3[28]).useStateFromStoresObject(
    items,
    () => ({
      canManageChannel: PermissionStore.can(constants3.MANAGE_CHANNELS, channel),
      canInvite: PermissionStore.can(constants3.CREATE_INSTANT_INVITE, channel),
    }),
    items1,
  );
  canManageChannel = stateFromStoresObject.canManageChannel;
  const tmp2Result10 = tmp2(tmp3[28]);
  const items2 = [closure_5];
  const items3 = [channel.id];
  const stateFromStores = tmp2(tmp3[28]).useStateFromStores(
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
        const result = channel(remixProject[12]).closeConjureAppChannelSheet();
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
        const result = channel(remixProject[12]).closeConjureAppChannelSheet();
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
        const result = channel(remixProject[12]).closeConjureAppChannelSheet();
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
        const result = channel(remixProject[12]).closeConjureAppChannelSheet();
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
        const result = channel(remixProject[12]).closeConjureAppChannelSheet();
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
        const result = channel(remixProject[12]).closeConjureAppChannelSheet();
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
          return guild_id(remixProject[31])(arg0, { entryPoint: "remix" });
        },
      };
      obj3.content = gesture(ConjureRemixSheetDefault, obj4);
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
    ChannelSettingsActionCreatorsDefault.setSection(canManageChannel ? React6.OVERVIEW : React6.NOTIFICATIONS);
    ChannelSettingsActionCreatorsDefault.open(channel.id);
    const tmp3Result = ChannelSettingsActionCreatorsDefault;
  }, items13);
  const items15 = [channel];
  const callback3 = noop.useCallback(() => {
    const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    const result1 = openConjureAppChannelSheet.openConjureAppChannelMembersSheet(channel.id);
  }, items14);
  closure_5 = tmp28;
  let tmp29 = tmp28;
  const callback4 = noop.useCallback(() => {
    const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    const result1 = instant_invite_InstantInviteUtils.showInstantInviteActionSheet(channel, {
      source: constants2.CONTEXT_MENU,
    });
  }, items15);
  if (channel.type === constants.DM) {
    tmp29 = !tmp2(tmp3[34]).isDMAppChannelOpenedFromPin(channel.id);
    const tmp2Result12 = tmp2(tmp3[34]);
  }
  let tmp31 = null;
  const tmp2Result11 = tmp2(tmp3[28]);
  if (channel.type === constants.DM) {
    tmp31 = tmp11;
  }
  const tmp6Result = guild_id(tmp3[35]);
  const items16 = [ConjurePinnedAppsStore];
  const items17 = [tmp11];
  let result = tmp28;
  const stateFromStores1 = tmp2(tmp3[28]).useStateFromStores(
    items16,
    () => {
      let isPinnedResult = null != closure_3;
      if (isPinnedResult) {
        isPinnedResult = ConjurePinnedAppsStore.isPinned(tmp.id);
      }
      return isPinnedResult;
    },
    items17,
  );
  if (channel.type === constants.DM) {
    result = tmp2(tmp3[36]).canPinConjureProjectToRail(tmp11);
    const tmp2Result14 = tmp2(tmp3[36]);
  }
  let result1 = tmp28;
  if (channel.type === constants.DM) {
    result1 = tmp2(tmp3[36]).projectHasProfileWidgetSurface(tmp11);
    const tmp2Result15 = tmp2(tmp3[36]);
  }
  const items18 = [, ,];
  ({ guild_id: arr19[0], id: arr19[1] } = channel);
  items18[2] = channel.type === constants.DM;
  const items19 = [tmp11];
  const callback5 = obj7.useCallback(() => {
    const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
    if (closure_5) {
      if (!tmpResult.isDMAppChannelOpenedFromPin(channel.id)) {
        conjureDMAppChannel.closeDMAppChannel(channel.id);
        const tmpResult2 = conjureDMAppChannel;
      }
      tmpResult = conjureDMAppChannel;
    }
    guild_id = channel.guild_id;
    if (guild_id == null) {
      guild_id = application_id;
    }
    openChannelSecondaryViewChatDefault(guild_id, channel.id);
  }, items18);
  const items20 = [tmp11];
  const callback6 = obj7.useCallback(() => {
    if (null != closure_3) {
      const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
      const result1 = ConjureSurfaceOrderSheet.openConjureSurfaceOrderSheet(tmp);
    }
  }, items19);
  const items21 = [tmp11];
  const callback7 = obj7.useCallback(() => {
    if (null != closure_3) {
      const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
      const result1 = ConjureSettingsSheet.openConjureProjectSettings(tmp.id, undefined);
    }
  }, items20);
  const items22 = [tmp11];
  const callback8 = obj7.useCallback(() => {
    if (null != user) {
      const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
      pinConjureApp.pinConjureApp(user.id, user.name);
    }
  }, items21);
  let callback9 = obj7.useCallback(() => {
    if (null != closure_3) {
      const result = openConjureAppChannelSheet.closeConjureAppChannelSheet();
      pinConjureApp.unpinConjureApp(tmp.id);
    }
  }, items22);
  let tmp41 = isConjureMobileEnabled1;
  const callback10 = obj7.useCallback(() => {
    const result = channel(remixProject[12]).closeConjureAppChannelSheet();
    const obj = channel(remixProject[12]);
    const result1 = channel(remixProject[41]).openOwnProfileWidgets();
  }, []);
  if (isConjureMobileEnabled1) {
    tmp41 = null != tmp11;
  }
  if (tmp41) {
    tmp41 = null != guild_id || tmp28;
    const tmp42 = null != guild_id || tmp28;
  }
  let tmp43 = channel.type === constants.GUILD_APP;
  if (!tmp43) {
    let tmp44 = tmp28;
    if (tmp28) {
      let projectHasBotSurfaceResult = null == tmp11;
      if (!projectHasBotSurfaceResult) {
        projectHasBotSurfaceResult = tmp2(tmp3[36]).projectHasBotSurface(tmp11);
        const tmp2Result16 = tmp2(tmp3[36]);
      }
      tmp44 = projectHasBotSurfaceResult;
    }
    tmp43 = tmp44;
  }
  const items23 = [
    closure_14(ConjureAppChannelSheetHeader, { channel, application: appChannelApplication, creator, originalCreator }),
    ,
    ,
    ,
    ,
    ,
  ];
  let tmp48Result = null;
  if (isConjureMobileEnabled) {
    tmp48Result = null;
    if (null != remixProject) {
      tmp48Result = null;
      if (null != guild_id) {
        let obj3 = { children: null };
        let obj4 = { onPress: callback, icon: null, label: null, trailing: null };
        const obj5 = { IconComponent: tmp2(tmp3[44]).PaperPlusIcon };
        obj4.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj5);
        const intl = tmp2(tmp3[18]).intl;
        obj4.label = intl.string(tmp6(tmp3[19]).XWgAfc);
        obj4.trailing = closure_14(tmp2(tmp3[45]).TableRowArrow, {});
        obj3.children = closure_14(tmp2(tmp3[42]).TableRow, obj4);
        tmp48Result = closure_14(AppMenuGroup, obj3);
      }
    }
  }
  items23[1] = tmp48Result;
  if (!tmp43) {
    if (null == memo) {
      if (null == memo1) {
        if (null == memo2) {
          let tmp46Result2 = null;
        }
        items23[2] = tmp46Result2;
        if (!result) {
          items23[3] = null;
          let tmp48Result15 = null;
          if (null != memo3) {
            const obj6 = { onPress: memo3, icon: null, label: null };
            const obj8 = { IconComponent: tmp2(tmp3[54]).CircleInformationIcon };
            obj6.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj8);
            const intl10 = tmp2(tmp3[18]).intl;
            obj6.label = intl10.string(tmp2(tmp3[18]).t.Sh2z9g);
            tmp48Result15 = closure_14(tmp2(tmp3[42]).TableRow, obj6);
          }
          const items24 = [tmp48Result15, , ,];
          let tmp48Result16 = null;
          if (result1) {
            const obj9 = { onPress: callback10, icon: null, label: null, trailing: null };
            const obj10 = { IconComponent: tmp2(tmp3[55]).UserIcon };
            obj9.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj10);
            const intl11 = tmp2(tmp3[18]).intl;
            obj9.label = intl11.string(tmp6(tmp3[19])["G1zp9+"]);
            obj9.trailing = closure_14(tmp2(tmp3[45]).TableRowArrow, {});
            tmp48Result16 = closure_14(tmp2(tmp3[42]).TableRow, obj9);
          }
          items24[1] = tmp48Result16;
          if (tmp28) {
            let tmp48Result17 = null;
            if (tmp41) {
              const obj11 = { onPress: callback7, icon: null, label: null, trailing: null };
              const obj12 = { IconComponent: tmp2(tmp3[56]).SettingsIcon };
              obj11.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj12);
              const intl13 = tmp2(tmp3[18]).intl;
              obj11.label = intl13.string(tmp6(tmp3[19]).FzfmQ8);
              obj11.trailing = closure_14(tmp2(tmp3[45]).TableRowArrow, {});
              tmp48Result17 = closure_14(tmp2(tmp3[42]).TableRow, obj11);
            }
            let tmp48Result18 = tmp48Result17;
          } else {
            const obj13 = { onPress: callback2, icon: null, label: null, trailing: null };
            if (canManageChannel) {
              let ChannelNotificationIcon = tmp2(tmp3[56]).SettingsIcon;
            } else {
              ChannelNotificationIcon = tmp2(tmp3[57]).ChannelNotificationIcon;
            }
            const obj14 = { IconComponent: ChannelNotificationIcon };
            obj13.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj14);
            const intl12 = tmp2(tmp3[18]).intl;
            const t = tmp2(tmp3[18]).t;
            obj13.label = intl12.string(canManageChannel ? t.XPDhcc : t.h850Ss);
            obj13.trailing = closure_14(tmp2(tmp3[45]).TableRowArrow, {});
            tmp48Result18 = closure_14(tmp2(tmp3[42]).TableRow, obj13);
          }
          items24[2] = tmp48Result18;
          let tmp48Result19 = null;
          if (null != memo4) {
            const obj15 = { onPress: memo4, icon: null, label: null, trailing: null };
            const obj16 = { IconComponent: tmp2(tmp3[58]).ShieldIcon };
            obj15.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj16);
            const intl14 = tmp2(tmp3[18]).intl;
            obj15.label = intl14.string(tmp6(tmp3[19]).wum6n2);
            obj15.trailing = closure_14(tmp2(tmp3[45]).TableRowArrow, {});
            tmp48Result19 = closure_14(tmp2(tmp3[42]).TableRow, obj15);
          }
          const obj17 = { children: null };
          items24[3] = tmp48Result19;
          obj17.children = items24;
          items23[4] = closure_15(AppMenuGroup, obj17);
          let tmp46Result = null;
          if (!tmp28) {
            const obj18 = { onPress: callback3, icon: null, label: null, trailing: null };
            const obj19 = { IconComponent: tmp2(tmp3[59]).GroupIcon };
            obj18.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj19);
            if (null != stateFromStores) {
              const intl16 = tmp2(tmp3[18]).intl;
              const obj20 = { count: stateFromStores };
              let formatToPlainStringResult = intl16.formatToPlainString(tmp2(tmp3[18]).t.AWmdd9, obj20);
            } else {
              const intl15 = tmp2(tmp3[18]).intl;
              formatToPlainStringResult = intl15.string(tmp2(tmp3[18]).t.x87QCk);
            }
            obj18.label = formatToPlainStringResult;
            obj18.trailing = closure_14(tmp2(tmp3[45]).TableRowArrow, {});
            const items25 = [closure_14(tmp2(tmp3[42]).TableRow, obj18)];
            let tmp48Result20 = null;
            if (stateFromStoresObject.canInvite) {
              const obj21 = { onPress: callback4, icon: null, label: null, trailing: null };
              const obj22 = { IconComponent: tmp2(tmp3[60]).GroupPlusIcon };
              obj21.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj22);
              const intl17 = tmp2(tmp3[18]).intl;
              obj21.label = intl17.string(tmp2(tmp3[18]).t["f1+QIK"]);
              obj21.trailing = closure_14(tmp2(tmp3[45]).TableRowArrow, {});
              tmp48Result20 = closure_14(tmp2(tmp3[42]).TableRow, obj21);
            }
            const obj23 = { children: null };
            items25[1] = tmp48Result20;
            obj23.children = items25;
            tmp46Result = closure_15(AppMenuGroup, obj23);
          }
          items23[5] = tmp46Result;
          let tmp48Result21 = null;
          if (null != memo5) {
            const obj24 = { children: null };
            const obj25 = { onPress: memo5, variant: "danger", icon: null, label: null };
            const obj26 = { IconComponent: tmp2(tmp3[61]).FlagIcon, variant: "danger" };
            obj25.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj26);
            const intl18 = tmp2(tmp3[18]).intl;
            obj25.label = intl18.string(tmp2(tmp3[18]).t.NgA5vp);
            obj24.children = closure_14(tmp2(tmp3[42]).TableRow, obj25);
            tmp48Result21 = closure_14(AppMenuGroup, obj24);
          }
          const obj27 = { children: null };
          items23[6] = tmp48Result21;
          obj27.children = items23;
          return closure_15(closure_16, obj27);
        } else {
          let obj28 = { onPress: null, icon: null, label: null };
          if (stateFromStores1) {
            obj28.onPress = callback9;
            const obj29 = { IconComponent: tmp2(tmp3[52]).PinUprightSlashIcon };
            obj28.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj29);
            const intl9 = tmp2(tmp3[18]).intl;
            callback9 = intl9.string(tmp6(tmp3[19]).fQk4Zq);
            obj28.label = callback9;
            let tmp61 = obj28;
          } else {
            obj28.onPress = callback8;
            const obj30 = { IconComponent: tmp2(tmp3[53]).PinUprightIcon };
            obj28.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj30);
            const intl8 = tmp2(tmp3[18]).intl;
            obj28.label = intl8.string(tmp6(tmp3[19]).ACVCM1);
            tmp61 = obj28;
          }
          obj28 = { children: closure_14(tmp2(tmp3[42]).TableRow, tmp61) };
          closure_14(AppMenuGroup, obj28);
        }
      }
    }
  }
  if (!tmp43) {
    const items26 = [null, , , , ,];
    let tmp48Result23 = null;
    if (null != memo) {
      const obj31 = { onPress: memo, icon: null, label: null };
      const obj32 = { IconComponent: tmp2(tmp3[47]).PlayIcon };
      obj31.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj32);
      const intl3 = tmp2(tmp3[18]).intl;
      obj31.label = intl3.string(tmp2(tmp3[18]).t.PPYvuv);
      tmp48Result23 = closure_14(tmp2(tmp3[42]).TableRow, obj31);
    }
    items26[1] = tmp48Result23;
    let tmp48Result24 = null;
    if (null != memo1) {
      const obj33 = { onPress: memo1, icon: null, label: null };
      const obj34 = { IconComponent: tmp2(tmp3[48]).RefreshIcon };
      obj33.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj34);
      const intl4 = tmp2(tmp3[18]).intl;
      obj33.label = intl4.string(tmp2(tmp3[18]).t.kHie4V);
      tmp48Result24 = closure_14(tmp2(tmp3[42]).TableRow, obj33);
    }
    items26[2] = tmp48Result24;
    let tmp48Result25 = null;
    if (null != memo2) {
      const obj35 = { onPress: memo2, icon: null, label: null };
      const obj36 = { IconComponent: tmp2(tmp3[49]).StopIcon };
      obj35.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj36);
      const intl5 = tmp2(tmp3[18]).intl;
      obj35.label = intl5.string(tmp2(tmp3[18]).t.wP5B4S);
      tmp48Result25 = closure_14(tmp2(tmp3[42]).TableRow, obj35);
    }
    items26[3] = tmp48Result25;
    let tmp48Result26 = null;
    if (tmp41) {
      const obj37 = { onPress: callback1, icon: null, label: null, trailing: null };
      const obj38 = { IconComponent: tmp2(tmp3[50]).MagicWandIcon };
      obj37.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj38);
      const intl6 = tmp2(tmp3[18]).intl;
      obj37.label = intl6.string(tmp6(tmp3[19]).jMMrDM);
      obj37.trailing = closure_14(tmp2(tmp3[45]).TableRowArrow, {});
      tmp48Result26 = closure_14(tmp2(tmp3[42]).TableRow, obj37);
    }
    items26[4] = tmp48Result26;
    let tmp48Result27 = null;
    if (tmp28) {
      tmp48Result27 = null;
      if (null != tmp11) {
        tmp48Result27 = null;
        if (tmp6Result(tmp31, { connect: false }).canReorder) {
          const obj39 = { onPress: callback6, icon: null, label: null, trailing: null };
          const obj40 = { IconComponent: tmp2(tmp3[51]).ArrowsUpDownIcon };
          obj39.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj40);
          const intl7 = tmp2(tmp3[18]).intl;
          obj39.label = intl7.string(tmp6(tmp3[19])["i/26hH"]);
          obj39.trailing = closure_14(tmp2(tmp3[45]).TableRowArrow, {});
          tmp48Result27 = closure_14(tmp2(tmp3[42]).TableRow, obj39);
        }
      }
    }
    const obj41 = { children: null };
    items26[5] = tmp48Result27;
    obj41.children = items26;
    tmp46Result2 = closure_15(tmp52, obj41);
  } else {
    const obj42 = { onPress: callback5, icon: null, label: null, trailing: null };
    const obj43 = { IconComponent: tmp2(tmp3[46]).ChatIcon };
    obj42.icon = closure_14(tmp2(tmp3[43]).TableRowIcon, obj43);
    const intl2 = tmp2(tmp3[18]).intl;
    let TableRowArrow = intl2.string;
    if (tmp29) {
      let kkKapG = tmp6(tmp3[19]).HOiFJu;
    } else {
      kkKapG = tmp2(tmp3[18]).t.kkKapG;
    }
    obj42.label = TableRowArrow(kkKapG);
    TableRowArrow = tmp2(tmp3[45]).TableRowArrow;
    obj42.trailing = closure_14(TableRowArrow, {});
    closure_14(tmp2(tmp3[42]).TableRow, obj42);
  }
  const tmp2Result13 = tmp2(tmp3[28]);
}
const View = fn(17).View;
const Constants = fn(1071);
({
  ChannelSettingsSections: closure_9,
  ChannelTypes: closure_10,
  InstantInviteSources: closure_11,
  ME: closure_12,
  Permissions: map1,
} = Constants);
const jsxProd = fn(21);
({ jsx: closure_14, jsxs: closure_15, Fragment: closure_16 } = jsxProd);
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
let closure_17 = createStyles.createStyles(obj);
let obj5 = { borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureAppChannelSheet.tsx");

export default noop.memo(function ConjureAppChannelSheet(channelId) {
  channelId = channelId.channelId;
  const tmp = closure_17();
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
    obj5.children = closure_14(ConjureAppChannelSheetContent, obj6);
    obj4.children = closure_14(tmp2(5925).Stack, obj5);
    obj3.children = closure_14(tmp2(7791).SafeAreaPaddingView, obj4);
    obj2.children = closure_14(tmp2(7162).BottomSheetScrollView, obj3);
    tmp6 = closure_14(tmp2(7819).BottomSheet, obj2);
  }
  return tmp6;
});
