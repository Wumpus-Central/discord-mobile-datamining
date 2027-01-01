// discord_app/modules/channel/native/ChannelLongPressActionSheet.tsx
import router_utils from "../../routing/router_utils.tsx";
import util from "../../../intl/index.native.tsx";
import asyncRequireImpl from "../../../../_runtime/02128_asyncRequireImpl.js";
import StageChannelPermissions from "../../stage_channels/StageChannelPermissions.tsx";
import RootNavigationRef from "../../main_tabs_v2/RootNavigationRef.native.tsx";
import useChatLayout from "../../chat/native/useChatLayout.tsx";
import ActionSheetActionCreators from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import ChannelRTCActionCreatorsDefault from "../../../actions/ChannelRTCActionCreators.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import showUserProfileActionSheetDefault from "../../user_profile/native/showUserProfileActionSheet.tsx";
import useChannelName from "../useChannelName.tsx";
import ToastUtils from "../../toast/native/ToastUtils.tsx";
import GuildActionCreatorsDefault from "../../../actions/GuildActionCreators.tsx";
import utils_ChannelUtils from "../../../utils/native/ChannelUtils.tsx";
import ReadStateActionCreators from "../../../actions/ReadStateActionCreators.tsx";
import OptInChannelsActionCreators from "../../opt_in_channels/OptInChannelsActionCreators.tsx";
import NotificationSettingsUtils from "../../../utils/NotificationSettingsUtils.tsx";
import NotificationSettingsModalActionCreatorsDefault from "../../../actions/NotificationSettingsModalActionCreators.tsx";
import ClipboardUtils from "../../../utils/ClipboardUtils.native.tsx";
import ActionSheetRow from "../../../design/components/Sheet/native/ActionSheetRow.native.tsx";
import ChannelActionCreatorsDefault from "../../../actions/ChannelActionCreators.tsx";
import ChannelSettingsActionCreatorsDefault from "../../../actions/ChannelSettingsActionCreators.tsx";
import ReportModals from "../../in_app_reports/ReportModals.tsx";
import CreateChannelModalActionCreatorsDefault from "../../../actions/native/CreateChannelModalActionCreators.tsx";
import getChannelA11yLabelDefault from "../getChannelA11yLabel.tsx";
import LeaveGroupDMConfirmationAlert from "../../group_dm/native/LeaveGroupDMConfirmationAlert.tsx";
import showChatGDMCustomizeActionSheetDefault from "../../group_dm/native/showChatGDMCustomizeActionSheet.tsx";
import instant_invite_InstantInviteUtils from "../../instant_invite/native/InstantInviteUtils.tsx";
import openFavoritesGuildMoveToCategoryActionSheetDefault from "../../favorites/native/openFavoritesGuildMoveToCategoryActionSheet.tsx";
import ConjureRemixSheet from "../../conjure/remix/native/ConjureRemixSheet.tsx";
import openConjureHomeScreenDefault from "../../conjure/home/native/openConjureHomeScreen.tsx";
import ChannelActionSheetUtils from "ChannelActionSheetUtils.tsx";
import InappropriateConversationsActionCreators from "../../self_mod/inappropriate_conversation/InappropriateConversationsActionCreators.tsx";
import MessageRequestActionCreators from "../../message_request/MessageRequestActionCreators.tsx";
import markChannelUnreadDefault from "../markChannelUnread.tsx";
import showThreadBrowserModalDefault from "../../threads/native/showThreadBrowserModal.tsx";
import ChannelCollapseActionCreatorsDefault from "../../../actions/ChannelCollapseActionCreators.tsx";
import hideLaunchPadDefault from "../../launchpad/native/hideLaunchPad.tsx";
import openAppChannelToChatDefault from "../../app_channels/native/openAppChannelToChat.tsx";
import closeAndExitAppChannelDefault from "../../app_channels/native/closeAndExitAppChannel.tsx";
import EmbeddedAppShimExperiment from "../../activities/experiments/EmbeddedAppShimExperiment.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelSpoilerAgreeStore from "../../spoiler_channels/ChannelSpoilerAgreeStore.tsx";
import StageInstanceStore from "../../stage_channels/StageInstanceStore.tsx";
import ActiveThreadsStore from "../../threads/ActiveThreadsStore.tsx";
import CategoryCollapseStore from "../../../stores/CategoryCollapseStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import CollapsedVoiceChannelStore from "../../../stores/CollapsedVoiceChannelStore.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import GuildRoleStore from "../../../stores/GuildRoleStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import ReadStateStore from "../../../stores/ReadStateStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import SelectedChannelStore from "../../../stores/SelectedChannelStore.tsx";
import UserGuildSettingsStore from "../../../stores/UserGuildSettingsStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
const ConjureRemixSheetDefault = ConjureRemixSheet;

require = fn;
function handleVoiceOrStageChannelConnectPress() {
  const self = this;
  const apply = closure_37.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_37 = async function _handleVoiceOrStageChannelConnectPress(arg0) {
  let guildStageVoice = arg0;
  c2 = 0;
  c3 = 0;
  return (async (arg0) => {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp2;
            closure_129_0 = guildStageVoice;
            const tmp21 = asyncRequireImpl;
            if (isGuildStageVoiceResult) {
              c2 = 2;
              c3 = 1;
              const obj4 = { value: tmp21(dependencyMap[22], dependencyMap.paths), done: false };
              return obj4;
            } else {
              c2 = 1;
              c3 = 1;
              const obj5 = { value: tmp21(dependencyMap[24], dependencyMap.paths), done: false };
              return obj5;
            }
            isGuildStageVoiceResult = guildStageVoice.isGuildStageVoice();
          }
        } else {
          if (1 === tmp5) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              value.openGuildVoiceModal(closure_129_0, "Channel List");
              c3 = 3;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 !== 2) {
            value.connectAndOpen(closure_129_0);
          }
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        }
      } catch (tmp12) {
        c3 = tmp;
        throw tmp12;
      }
    }
  })();
};
function ChannelLongPressActionSheetConnected(channel) {
  channel = channel.channel;
  const onClose = channel.onClose;
  let guildId;
  let setting;
  closure_5 = undefined;
  let isConjureChannelCandidate;
  let frameId;
  let items18;
  const tmp2 = guildId;
  const analyticsLocations = onClose(guildId[95])(onClose(guildId[96]).CHANNEL_LONG_PRESS_MENU).analyticsLocations;
  guildId = channel.getGuildId();
  const tmp5 = channel;
  let tmp3 = onClose(guildId[95]);
  const isFavoritesGuildSelected = channel(guildId[97]).useIsFavoritesGuildSelected();
  let obj = channel(guildId[97]);
  items = [GuildStore];
  const stateFromStores = channel(guildId[98]).useStateFromStores(items, () => GuildStore.getGuild(guildId));
  let obj2 = channel(guildId[98]);
  const items1 = [PermissionStore];
  const stateFromStoresObject = channel(guildId[98]).useStateFromStoresObject(items1, () => {
    let canResult = PermissionStore.can(constants7.MANAGE_CHANNELS, channel);
    const obj2 = {
      canManageChannel: canResult,
      canEditChannel: null,
      canCreateInstantInvite: null,
      canConnect: null,
      canModerateStage: null,
    };
    let canResult1 = PermissionStore.can(channel.accessPermissions, channel);
    if (canResult1) {
      if (!canResult) {
        canResult = PermissionStore.can(constants7.MANAGE_ROLES, channel);
      }
      if (!canResult) {
        canResult = PermissionStore.can(constants7.MANAGE_WEBHOOKS, channel);
      }
      canResult1 = canResult;
    }
    obj2.canEditChannel = canResult1;
    obj2.canCreateInstantInvite = PermissionStore.can(constants7.CREATE_INSTANT_INVITE, channel);
    obj2.canConnect = PermissionStore.can(constants7.CONNECT, channel);
    obj2.canModerateStage = PermissionStore.can(StageChannelPermissions.MODERATE_STAGE_CHANNEL_PERMISSIONS, channel);
    return obj2;
  });
  ({ canManageChannel, canCreateInstantInvite, canConnect, canEditChannel, canModerateStage } = stateFromStoresObject);
  let obj3 = channel(guildId[98]);
  if (guildId == null) {
    guildId = closure_31;
  }
  const optInEnabledForGuild = channel(guildId[100]).useOptInEnabledForGuild(guildId);
  let obj4 = channel(guildId[100]);
  const items2 = [UserGuildSettingsStore];
  const stateFromStoresObject1 = tmp5(tmp2[98]).useStateFromStoresObject(items2, () => {
    const obj = {
      isOptedIn: UserGuildSettingsStore.isChannelOptedIn(guildId, channel.id),
      isParentOptedIn: null,
      isPinned: null,
    };
    let tmp = guildId;
    obj.isParentOptedIn = null != channel.parent_id && UserGuildSettingsStore.isChannelOptedIn(tmp, channel.parent_id);
    if (tmp == null) {
      tmp = items;
    }
    obj.isPinned = UserGuildSettingsStore.isFavorite(tmp, channel.id);
    return obj;
  });
  ({ isOptedIn, isPinned, isParentOptedIn } = stateFromStoresObject1);
  const tmp5Result = tmp5(tmp2[98]);
  const items3 = [UserGuildSettingsStore];
  const stateFromStores1 = tmp5(tmp2[98]).useStateFromStores(items3, () =>
    UserGuildSettingsStore.isChannelMuted(guildId, channel.id),
  );
  const tmp5Result18 = tmp5(tmp2[98]);
  const items4 = [ReadStateStore];
  const stateFromStores2 = tmp5(tmp2[98]).useStateFromStores(items4, () =>
    ReadStateStore.hasUnreadOrMentions(channel.id),
  );
  const tmp5Result19 = tmp5(tmp2[98]);
  const canMarkChannelUnread = tmp5(tmp2[63]).useCanMarkChannelUnread(channel);
  const tmp5Result20 = tmp5(tmp2[63]);
  const items5 = [items18];
  const stateFromStores3 = tmp5(tmp2[98]).useStateFromStores(items5, () => {
    let hasThreadsForChannelResult = null != guildId;
    if (hasThreadsForChannelResult) {
      hasThreadsForChannelResult = ActiveThreadsStore.hasThreadsForChannel(tmp, channel.id);
    }
    return hasThreadsForChannelResult;
  });
  const tmp5Result21 = tmp5(tmp2[98]);
  const items6 = [CategoryCollapseStore];
  const stateFromStores4 = tmp5(tmp2[98]).useStateFromStores(items6, () =>
    CategoryCollapseStore.isCollapsed(channel.parent_id),
  );
  const tmp5Result22 = tmp5(tmp2[98]);
  const items7 = [CollapsedVoiceChannelStore];
  const stateFromStores5 = tmp5(tmp2[98]).useStateFromStores(items7, () =>
    CollapsedVoiceChannelStore.isCollapsed(channel.id),
  );
  const tmp5Result23 = tmp5(tmp2[98]);
  const items8 = [frameId];
  const stateFromStores6 = tmp5(tmp2[98]).useStateFromStores(items8, () => StageInstanceStore.isLive(channel.id));
  const tmp5Result24 = tmp5(tmp2[98]);
  let tmpResult = onClose(tmp2[30]);
  const tmpResultResult = onClose(tmp2[30])(channel, channel.isPrivate());
  const DeveloperMode = tmp5(tmp2[102]).DeveloperMode;
  setting = DeveloperMode.useSetting();
  const tmp24 = channel.isGuildVocal() && !canConnect;
  closure_5 = tmp24;
  const tmp22 = onClose(tmp2[101])(channel);
  const items9 = [ChannelStore, GuildMemberStore, GuildRoleStore, GuildStore, RelationshipStore, UserStore];
  const items10 = [channel, stateFromStores, tmp24];
  const stateFromStoresObject2 = tmp5(tmp2[98]).useStateFromStoresObject(
    items9,
    () => {
      const obj2 = { locked, isRulesChannel: null };
      let rulesChannelId;
      if (stateFromStores != null) {
        rulesChannelId = stateFromStores.rulesChannelId;
      }
      obj2.isRulesChannel = rulesChannelId === channel.id;
      return {
        ChannelIcon: utils_ChannelUtils.getChannelIconComponent(channel, obj2),
        channelLabel: getChannelA11yLabelDefault({ channel }),
      };
    },
    items10,
  );
  const channelLabel = stateFromStoresObject2.channelLabel;
  if (null != stateFromStores) {
    if (!tmp24) {
      const obj5 = {
        "aria-label": channelLabel,
        guild: stateFromStores,
        channel,
        size: tmp5(tmp2[105]).GuildIconWithChannelTypeSizes.LARGE_48,
        IconComponent: tmp27,
      };
      let tmp29 = jsx(tmp5(tmp2[105]).GuildIconWithChannelType, {
        "aria-label": channelLabel,
        guild: stateFromStores,
        channel,
        size: tmp5(tmp2[105]).GuildIconWithChannelTypeSizes.LARGE_48,
        IconComponent: tmp27,
      });
      let tmp28 = jsx;
    } else {
      let concat = tmp5(tmp2[25]).intl;
      let str = concat.string;
      let t = tmp5(tmp2[25]).t;
      t = str(channel.isGuildStageVoice() ? t.pKZ4I8 : t.aa0FYn);
      const _HermesInternal = HermesInternal;
      concat = HermesInternal.concat;
      str = ", ";
      const combined = concat(channelLabel, ", ", t);
      const isGuildStageVoiceResult = channel.isGuildStageVoice();
    }
  } else {
    tmp28 = jsx;
    const obj6 = { size: tmp5(tmp2[106]).AvatarSizes.LARGE, channel };
    tmp29 = jsx(tmp5(tmp2[106]).Avatar, { size: tmp5(tmp2[106]).AvatarSizes.LARGE, channel });
  }
  const tmp5Result25 = tmp5(tmp2[98]);
  const items11 = [UserStore];
  const stateFromStores7 = tmp5(tmp2[98]).useStateFromStores(items11, () => currentUser.getCurrentUser());
  const tmp5Result26 = tmp5(tmp2[98]);
  const tmp35 = null != stateFromStores7 && channel.isOwner(stateFromStores7.id);
  const items12 = [UserGuildSettingsStore];
  const stateFromStores8 = tmp5(tmp2[98]).useStateFromStores(items12, () =>
    UserGuildSettingsStore.isMessagesFavorite(channel.id),
  );
  const tmp5Result27 = tmp5(tmp2[98]);
  const inappropriateConversationsTiers = tmp5(tmp2[107]).useInappropriateConversationsTiers(channel);
  let isTier1;
  if (inappropriateConversationsTiers != null) {
    isTier1 = inappropriateConversationsTiers.isTier1;
  }
  let tmp39 = null != isTier1;
  if (tmp39) {
    let isTier11;
    if (inappropriateConversationsTiers != null) {
      isTier11 = inappropriateConversationsTiers.isTier1;
    }
    tmp39 = !isTier11;
  }
  let isTier2;
  if (inappropriateConversationsTiers != null) {
    isTier2 = inappropriateConversationsTiers.isTier2;
  }
  let tmp42 = null != isTier2;
  if (tmp42) {
    let isTier21;
    if (inappropriateConversationsTiers != null) {
      isTier21 = inappropriateConversationsTiers.isTier2;
    }
    tmp42 = !isTier21;
  }
  const tmp5Result28 = tmp5(tmp2[107]);
  const items13 = [isConjureChannelCandidate];
  const stateFromStores9 = tmp5(tmp2[98]).useStateFromStores(items13, () =>
    ChannelSpoilerAgreeStore.didAgree(channel.id),
  );
  const tmp5Result29 = tmp5(tmp2[98]);
  const tmp46 = onClose(tmp2[109])(channel);
  const tmp47 = onClose(tmp2[110])(channel);
  let isFavorites;
  if (tmp47 != null) {
    isFavorites = tmp47.isFavorites;
  }
  let tmp49 = null;
  if (true === isFavorites) {
    const destinations = tmp47.destinations;
    tmp49 = null;
    if (destinations.some((disabled) => !disabled.disabled)) {
      tmp49 = tmp47;
    }
  }
  const tmp45 = onClose(tmp2[108])(channel);
  isConjureChannelCandidate = tmp5(tmp2[111]).useIsConjureChannelCandidate(channel, "ChannelLongPressActionSheet");
  let tmp52 = null;
  const tmp5Result30 = tmp5(tmp2[111]);
  if (isConjureChannelCandidate) {
    tmp52 = channel;
  }
  const tmpResult1Result = onClose(tmp2[112])(tmp52);
  const tmpResult3 = onClose(tmp2[112]);
  const items14 = [UserStore];
  const items15 = [channel];
  const stateFromStores10 = tmp5(tmp2[98]).useStateFromStores(
    items14,
    () => {
      let user = null;
      if (channel.isDM()) {
        user = UserStore.getUser(channel.getRecipientId());
      }
      return user;
    },
    items15,
  );
  let tmp56 = null;
  if (channel.type === constants5.GUILD_VOICE) {
    application_id = channel.application_id;
    if (application_id == null) {
      application_id = null;
    }
    tmp56 = application_id;
  }
  const obj7 = {
    applicationId: tmp56,
    botUser: stateFromStores10,
    shouldFetch: null,
    location: "ChannelLongPressActionSheet",
  };
  let tmp59 = null != tmp56;
  const tmp5Result31 = tmp5(tmp2[98]);
  if (!tmp59) {
    let bot;
    if (stateFromStores10 != null) {
      bot = stateFromStores10.bot;
    }
    tmp59 = true === bot;
  }
  obj7.shouldFetch = tmp59;
  let tmpResult2Result = tmpResult1Result;
  if (tmpResult1Result == null) {
    tmpResult2Result = tmpResult4(obj7);
  }
  let str3 = "app_channel";
  if (!isConjureChannelCandidate) {
    let str4 = "bot_dm";
    if (null != tmp56) {
      str4 = "voice_channel";
    }
    str3 = str4;
  }
  const tmp62 = onClose(tmp2[114])(channel);
  frameId = tmp62.frameId;
  tmpResult4 = onClose(tmp2[113]);
  const items16 = [tmp5(tmp2[115]).ApexExperimentStore];
  const items17 = [isConjureChannelCandidate, frameId];
  const stateFromStores11 = tmp5(tmp2[98]).useStateFromStores(
    items16,
    () => {
      let tmp = isConjureChannelCandidate;
      if (isConjureChannelCandidate) {
        tmp = null != frameId;
      }
      if (tmp) {
        tmp = 2 === EmbeddedAppShimExperiment.getEmbeddedAppShimVersion("ChannelLongPressActionSheet");
      }
      return tmp;
    },
    items17,
  );
  const tmp64 = onClose(tmp2[117])(channel, isConjureChannelCandidate, onClose);
  const tmp5Result32 = tmp5(tmp2[98]);
  let tmp65 = null != tmpResult2Result;
  if (!tmp65) {
    tmp65 = null != tmp64.remixProject;
  }
  const isConjureMobileEnabled = tmp5(tmp2[118]).useIsConjureMobileEnabled(tmp65, "ChannelLongPressActionSheet");
  const tmp67 = onClose(tmp2[119])(channel, "ChannelLongPressActionSheet");
  if (stateFromStores7 != null) {
    const isStaffResult = stateFromStores7.isStaff();
  }
  let tmp69 = null;
  if (isConjureMobileEnabled) {
    tmp69 = null;
    if (!tmp64.hasEditButton) {
      let id;
      if (tmpResult2Result != null) {
        id = tmpResult2Result.id;
      }
      if (id == null) {
        id = null;
      }
      tmp69 = id;
    }
  }
  let remixProject = null;
  if (isConjureMobileEnabled) {
    remixProject = null;
    if (!tmp64.hasCopyButton) {
      remixProject = tmp64.remixProject;
    }
  }
  let userMuted = null;
  if (stateFromStores11) {
    userMuted = tmp62.userMuted;
  }
  closure_129_0 = channel;
  closure_129_1 = stateFromStores1;
  closure_129_2 = isOptedIn;
  closure_129_3 = isPinned;
  closure_129_4 = stateFromStores8;
  closure_129_5 = analyticsLocations;
  closure_129_6 = tmp49;
  closure_129_7 = tmp69;
  closure_129_8 = str3;
  closure_129_9 = frameId;
  closure_129_10 = remixProject;
  const guildId1 = channel.getGuildId();
  closure_129_11 = guildId1;
  const obj8 = { sectionKey: "dm", buttons: [] };
  if (channel.isDM()) {
    let buttons = obj8.buttons;
    const obj9 = { label: null, IconComponent: null, onPress: null };
    let intl = tmp5(tmp2[25]).intl;
    obj9.label = intl.string(tmp5(tmp2[25]).t.LYju5J);
    obj9.IconComponent = tmp5(tmp2[26]).UserCircleIcon;
    obj9.onPress = function onPress() {
      const obj = { userId: channel.getRecipientId(), channelId: channel.id, sourceAnalyticsLocations };
      showUserProfileActionSheetDefault(obj);
    };
    buttons.push(obj9);
    if (!isFavoritesGuildSelected) {
      const buttons1 = obj8.buttons;
      const obj10 = { label: null, IconComponent: null, onPress: null };
      let intl2 = tmp5(tmp2[25]).intl;
      obj10.label = intl2.string(tmp5(tmp2[25]).t.jsvgc3);
      obj10.IconComponent = tmp5(tmp2[28]).UserMinusIcon;
      obj10.onPress = function onPress() {
        ChannelActionCreatorsDefault.closePrivateChannel(
          channel.id,
          SelectedChannelStore.getCurrentlySelectedChannelId() === channel.id,
        );
      };
      buttons1.push(obj10);
    }
  }
  const obj11 = { sectionKey: "gdm", buttons: [] };
  const obj12 = { sectionKey: "gdm-destructive", buttons: [] };
  if (channel.isGroupDM()) {
    if (!isFavoritesGuildSelected) {
      const buttons2 = obj12.buttons;
      const obj13 = { label: null, IconComponent: null, isDestructive: true, onPress: null };
      let intl3 = tmp5(tmp2[25]).intl;
      obj13.label = intl3.string(tmp5(tmp2[25]).t["26C4oi"]);
      obj13.IconComponent = tmp5(tmp2[28]).UserMinusIcon;
      obj13.onPress = function onPress() {
        const channelName = useChannelName.computeChannelName(channel, UserStore, RelationshipStore);
        const intl = util.intl;
        const intl2 = util.intl;
        const formatToPlainStringResult = intl.formatToPlainString(util.t.hJ5Ap4, { name: channelName });
        let formatResult1 = intl2.format(util.t.SSIVOu, { name: channelName });
        let formatToPlainStringResult1 = formatToPlainStringResult;
        if (channel.isManaged()) {
          const intl3 = util.intl;
          const obj2 = { name: channelName };
          formatToPlainStringResult1 = intl3.formatToPlainString(util.t.hVGjEW, obj2);
          const intl4 = util.intl;
          const obj3 = { name: channelName };
          formatResult1 = intl4.format(util.t.IK1Qvs, obj3);
        }
        const formatResult = intl2.format(util.t.SSIVOu, { name: channelName });
        const obj4 = {
          title: formatToPlainStringResult1,
          body: formatResult1,
          confirmText: null,
          cancelText: null,
          onConfirm: null,
        };
        const intl5 = util.intl;
        obj4.confirmText = intl5.string(util.t.p89ACt);
        const intl6 = util.intl;
        obj4.cancelText = intl6.string(util.t.gm1Vej);
        obj4.onConfirm = function onConfirm(arg0) {
          onClose(guildId[29]).closePrivateChannel(
            user.id,
            currentlySelectedChannelId.getCurrentlySelectedChannelId() === user.id,
            arg0,
          );
        };
        const result = LeaveGroupDMConfirmationAlert.openLeaveGroupDMConfirmationAlert(obj4);
        const tmpResult = LeaveGroupDMConfirmationAlert;
      };
      buttons2.push(obj13);
    }
    const buttons3 = obj11.buttons;
    const obj14 = { label: null, IconComponent: null, onPress: null };
    let intl4 = tmp5(tmp2[25]).intl;
    obj14.label = intl4.string(tmp5(tmp2[25]).t["1r5E+m"]);
    obj14.IconComponent = tmp5(tmp2[32]).PencilIcon;
    obj14.onPress = function onPress() {
      showChatGDMCustomizeActionSheetDefault({ channelId: channel.id });
    };
    buttons3.push(obj14);
    if (tmp35) {
      const buttons4 = obj11.buttons;
      const obj15 = { label: null, IconComponent: null, onPress: null };
      let intl5 = tmp5(tmp2[25]).intl;
      obj15.label = intl5.string(tmp5(tmp2[25]).t.OQ9MKu);
      obj15.IconComponent = tmp5(tmp2[34]).LinkIcon;
      obj15.onPress = function onPress() {
        ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(10909, dependencyMap.paths), { channelId: channel.id });
      };
      buttons4.push(obj15);
    }
  }
  items18 = [];
  if (obj8.buttons.length > 0) {
    items18.push(obj8);
  }
  let tmp80 = isFavoritesGuildSelected;
  if (isFavoritesGuildSelected) {
    tmp80 = null != channel.guild_id;
  }
  if (tmp80) {
    tmp80 = !channel.isCategory();
  }
  if (tmp80) {
    const obj16 = { sectionKey: "go-to-server", buttons: null };
    const obj17 = { label: null, IconComponent: null, onPress: null };
    let intl6 = tmp5(tmp2[25]).intl;
    obj17.label = intl6.string(tmp(tmp2[37])["3KruG3"]);
    obj17.IconComponent = tmp5(tmp2[38]).ServerIcon;
    obj17.onPress = function onPress() {
      router_utils.transitionToGuild(channel.guild_id, channel.id);
    };
    const items19 = [obj17];
    obj16.buttons = items19;
    items18.push(obj16);
  }
  if (null != tmp46) {
    const obj18 = { sectionKey: "favorites-add-to-category", buttons: null };
    const obj19 = { label: tmp46.label, IconComponent: tmp5(tmp2[40]).PlusLargeIcon, onPress: tmp46.perform };
    const items20 = [obj19];
    obj18.buttons = items20;
    items18.push(obj18);
  }
  const items21 = [];
  if (null != tmp49) {
    const obj20 = {
      label: tmp49.label,
      IconComponent: tmp5(tmp2[41]).FolderIcon,
      onPress() {
        openFavoritesGuildMoveToCategoryActionSheetDefault(channel.id, isConjureChannelCandidate);
      },
    };
    items21.push(obj20);
  }
  const tmp84 = onClose(tmp2[43])(tmp45);
  if (null != tmp84) {
    items21.push(tmp84);
  }
  if (items21.length > 0) {
    const obj21 = { sectionKey: "favorites", buttons: items21 };
    items18.push(obj21);
  }
  const obj22 = { sectionKey: "conjure", buttons: [] };
  if (tmp87) {
    const buttons5 = obj22.buttons;
    const obj23 = { label: null, IconComponent: null, onPress: null };
    const intl7 = tmp5(tmp2[25]).intl;
    obj23.label = intl7.string(tmp(tmp2[44]).XWgAfc);
    obj23.IconComponent = tmp5(tmp2[45]).PaperPlusIcon;
    obj23.onPress = function onPress() {
      const obj2 = {
        key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY,
        content: jsx(ConjureRemixSheetDefault, {
          project,
          currentGuildId,
          onRemixed(arg0) {
            return onClose(guildId[48])(arg0);
          },
        }),
      };
      ActionSheetActionCreators.showActionSheet(obj2);
    };
    buttons5.push(obj23);
  }
  if (null != tmp69) {
    const buttons6 = obj22.buttons;
    const obj24 = { label: null, IconComponent: null, onPress: null };
    const intl8 = tmp5(tmp2[25]).intl;
    obj24.label = intl8.string(tmp(tmp2[44]).jMMrDM);
    obj24.IconComponent = tmp5(tmp2[49]).MagicWandIcon;
    obj24.onPress = function onPress() {
      openConjureHomeScreenDefault(frameId, { entryPoint: items18 });
    };
    buttons6.push(obj24);
  }
  if (obj22.buttons.length > 0) {
    items18.push(obj22);
  }
  const obj25 = { sectionKey: "channel-actions", buttons: [] };
  if (canCreateInstantInvite) {
    canCreateInstantInvite = channel.type !== constants5.GUILD_CATEGORY;
  }
  if (canCreateInstantInvite) {
    const buttons7 = obj25.buttons;
    const obj26 = { label: null, IconComponent: null, onPress: null };
    const intl9 = tmp5(tmp2[25]).intl;
    obj26.label = intl9.string(tmp5(tmp2[25]).t.VINpSK);
    obj26.IconComponent = tmp5(tmp2[50]).GroupPlusIcon;
    obj26.onPress = function onPress() {
      const result = instant_invite_InstantInviteUtils.showInstantInviteActionSheet(channel, {
        source: constants6.CONTEXT_MENU,
      });
    };
    buttons7.push(obj26);
  }
  let isThreadResult = isFavoritesGuildSelected;
  if (!isFavoritesGuildSelected) {
    isThreadResult = null == guildId1;
  }
  if (!isThreadResult) {
    isThreadResult = channel.isThread();
  }
  if (!isThreadResult) {
    if (channel.isCategory()) {
      if (optInEnabledForGuild) {
        const buttons8 = obj25.buttons;
        const push = buttons8.push;
        const obj27 = { label: null, IconComponent: null, onPress: null };
        const intl11 = tmp5(tmp2[25]).intl;
        const string2 = intl11.string;
        const t3 = tmp5(tmp2[25]).t;
        if (isParentOptedIn) {
          obj27.label = string2(t3.jNphKT);
          obj27.IconComponent = tmp5(tmp2[55]).XSmallIcon;
          obj27.onPress = function onPress() {
            if (null != channel.parent_id) {
              const obj = OptInChannelsActionCreators;
              const obj2 = { section: constants3.CHANNEL_ACTION_SHEET };
              obj.setOptInChannel(currentGuildId, tmp.parent_id, false, obj2);
            }
          };
          push(obj27);
        } else {
          if (isOptedIn) {
            let string2Result = string2(t3["3zySTA"]);
          } else {
            string2Result = string2(t3["9mysCh"]);
          }
          obj27.label = string2Result;
          if (isOptedIn) {
            let PlusLargeIcon = tmp5(tmp2[55]).XSmallIcon;
          } else {
            PlusLargeIcon = tmp5(tmp2[40]).PlusLargeIcon;
          }
          obj27.IconComponent = PlusLargeIcon;
          obj27.onPress = function onPress() {
            OptInChannelsActionCreators.setOptInChannel(currentGuildId, channel.id, !guildId, {
              section: constants3.CHANNEL_ACTION_SHEET,
            });
          };
          push(obj27);
        }
      }
    } else {
      const buttons9 = obj25.buttons;
      const intl10 = tmp5(tmp2[25]).intl;
      const string = intl10.string;
      let t2 = tmp5(tmp2[25]).t;
      if (isPinned) {
        let stringResult = string(t2.M5PWSf);
      } else {
        stringResult = string(t2.RMpwZu);
      }
      const obj28 = {
        label: stringResult,
        IconComponent: tmp5(tmp2[52]).PinIcon,
        onPress() {
          OptInChannelsActionCreators.setIsFavorite(currentGuildId, channel.id, !stateFromStores, {
            section: constants3.CHANNEL_ACTION_SHEET,
          });
          if (!stateFromStores) {
            const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
            if (null != rootNavigationRef) {
              const currentRoute = rootNavigationRef.getCurrentRoute();
              let name;
              if (currentRoute != null) {
                name = currentRoute.name;
              }
              const currentRoute1 = rootNavigationRef.getCurrentRoute();
              if (currentRoute1 != null) {
                const params = currentRoute1.params;
              }
              let tmp10 = "guilds" === name;
              if (tmp10) {
                guildId = undefined;
                if (params != null) {
                  guildId = params.guildId;
                }
                tmp10 = guildId === currentGuildId;
              }
              if (tmp10) {
                const obj3 = { jumpToChannelId: channel.id };
                rootNavigationRef.setParams(obj3);
              }
            }
            const tmpResult = RootNavigationRef;
          }
          const obj2 = { section: constants3.CHANNEL_ACTION_SHEET };
        },
      };
      t2 = buttons9.push(obj28);
    }
  }
  let isForumLikeChannelResult = frameId(channel.type);
  if (!isForumLikeChannelResult) {
    isForumLikeChannelResult = project(channel.type);
  }
  if (!isForumLikeChannelResult) {
    isForumLikeChannelResult = channel.isForumLikeChannel();
  }
  if (isForumLikeChannelResult) {
    const buttons10 = obj25.buttons;
    const obj29 = { label: null, IconComponent: null, isDestructive: false, onPress: null };
    const intl12 = tmp5(tmp2[25]).intl;
    obj29.label = intl12.string(tmp5(tmp2[25]).t.WqhZss);
    obj29.IconComponent = tmp5(tmp2[34]).LinkIcon;
    obj29.onPress = function onPress() {
      const result = ChannelActionSheetUtils.copyGuildChannelOrThreadLink(channel.guild_id, channel.id);
    };
    buttons10.push(obj29);
  }
  let isPrivateResult = !isFavoritesGuildSelected;
  if (!isFavoritesGuildSelected) {
    isPrivateResult = channel.isPrivate();
  }
  if (!isPrivateResult) {
    const obj30 = { sectionKey: "safety-warning-tooling", buttons: [] };
    if (tmp39) {
      const buttons11 = obj30.buttons;
      const obj31 = { label: null, IconComponent: null, onPress: null };
      const intl14 = tmp5(tmp2[25]).intl;
      obj31.label = intl14.string(tmp5(tmp2[25]).t.EuzCET);
      obj31.IconComponent = tmp5(tmp2[57]).WarningIcon;
      obj31.onPress = function onPress() {
        const result = InappropriateConversationsActionCreators.markAsInappropriateConversation(
          channel.id,
          SafetyWarningTypes.INAPPROPRIATE_CONVERSATION_TIER_1,
        );
      };
      buttons11.push(obj31);
    }
    if (tmp42) {
      const buttons12 = obj30.buttons;
      const obj32 = { label: null, IconComponent: null, onPress: null };
      const intl15 = tmp5(tmp2[25]).intl;
      obj32.label = intl15.string(tmp5(tmp2[25]).t["tBw/1i"]);
      obj32.IconComponent = tmp5(tmp2[57]).WarningIcon;
      obj32.onPress = function onPress() {
        const result = InappropriateConversationsActionCreators.markAsInappropriateConversation(
          channel.id,
          SafetyWarningTypes.INAPPROPRIATE_CONVERSATION_TIER_2,
        );
      };
      buttons12.push(obj32);
    }
    if (obj30.buttons.length > 0) {
      items18.push(obj30);
    }
    if (true === isStaffResult) {
      if (setting) {
        if (channel.isDM()) {
          const obj33 = { sectionKey: "message-request", buttons: [] };
          if (true !== channel.isMessageRequest) {
            const buttons13 = obj33.buttons;
            const obj34 = { label: null, IconComponent: null, onPress: null };
            const intl16 = tmp5(tmp2[25]).intl;
            obj34.label = intl16.string(tmp5(tmp2[25]).t.L6623r);
            obj34.IconComponent = tmp5(tmp2[59]).InboxIcon;
            obj34.onPress = function onPress() {
              MessageRequestActionCreators.markAsMessageRequest(channel.id);
            };
            buttons13.push(obj34);
          }
          const buttons14 = obj33.buttons;
          const obj35 = { label: null, IconComponent: null, onPress: null };
          const intl17 = tmp5(tmp2[25]).intl;
          obj35.label = intl17.string(tmp5(tmp2[25]).t["85YWlY"]);
          obj35.IconComponent = tmp5(tmp2[59]).InboxIcon;
          obj35.onPress = function onPress() {
            const result = MessageRequestActionCreators.clearMessageRequestState(channel.id);
          };
          buttons14.push(obj35);
          if (obj33.buttons.length > 0) {
            items18.push(obj33);
          }
        }
      }
    }
    if (obj25.buttons.length > 0) {
      items18.push(obj25);
    }
    const obj36 = { sectionKey: "notifications", buttons: [] };
    if (tmp111) {
      const MarkChannelUnreadExperiment = tmp5(tmp2[61]).MarkChannelUnreadExperiment;
      if (MarkChannelUnreadExperiment.getConfig({ location: "channel_action_sheet" }).enabled) {
        if (!stateFromStores2) {
          if (canMarkChannelUnread) {
            const buttons15 = obj36.buttons;
            const obj37 = { label: null, IconComponent: null, onPress: null };
            const intl18 = tmp5(tmp2[25]).intl;
            obj37.label = intl18.string(tmp5(tmp2[25]).t.RpE9k7);
            obj37.IconComponent = tmp5(tmp2[62]).ChatMarkUnreadIcon;
            obj37.onPress = function onPress() {
              markChannelUnreadDefault(channel.id);
            };
            buttons15.push(obj37);
          }
        }
      }
      const buttons16 = obj36.buttons;
      const obj38 = { label: null, IconComponent: null, onPress: null };
      const intl19 = tmp5(tmp2[25]).intl;
      obj38.label = intl19.string(tmp5(tmp2[25]).t.e6RscS);
      obj38.IconComponent = tmp5(tmp2[64]).EyeIcon;
      obj38.onPress = function onPress() {
        ReadStateActionCreators.ackChannel(channel, {
          section: constants3.CHANNEL_ACTION_SHEET,
          object: constants2.MARK_CHANNEL_AS_READ_BUTTON,
          objectType: constants.ACK_MANUAL,
        });
      };
      buttons16.push(obj38);
    }
    if (!closure_12(channel.type)) {
      if (tmp121) {
        const buttons17 = obj36.buttons;
        const obj39 = { label: null, IconComponent: null, disableColor: true, onPress: null };
        const intl27 = tmp5(tmp2[25]).intl;
        obj39.label = intl27.string(tmp5(tmp2[25]).t.h850Ss);
        obj39.IconComponent = tmp5(tmp2[70]).ChannelNotificationIcon;
        obj39.onPress = function onPress() {
          ChannelSettingsActionCreatorsDefault.setSection(constants4.NOTIFICATIONS);
          ChannelSettingsActionCreatorsDefault.open(channel.id);
        };
        buttons17.push(obj39);
      }
      if (obj36.buttons.length > 0) {
        items18.push(obj36);
      }
      const obj40 = { sectionKey: "threads", buttons: [] };
      tmp121 =
        tmp97(channel.type) || channel.isCategory() || channel.isGuildStageVoice() || channel.isForumLikeChannel();
      if (!tmp124) {
        const buttons18 = obj40.buttons;
        const obj41 = { label: null, IconComponent: null, onPress: null };
        const intl28 = tmp5(tmp2[25]).intl;
        obj41.label = intl28.string(tmp5(tmp2[25]).t.B2panI);
        obj41.IconComponent = tmp5(tmp2[72]).ThreadIcon;
        obj41.onPress = function onPress() {
          showThreadBrowserModalDefault(channel);
        };
        buttons18.push(obj41);
      }
      if (obj40.buttons.length > 0) {
        items18.push(obj40);
      }
      const obj42 = { sectionKey: "voice", buttons: [] };
      tmp124 = channel.isThread() || channel.isForumLikeChannel() || !stateFromStores3 || tmp22;
      if (!tmp128) {
        if (channel.isGuildVocal()) {
          const buttons19 = obj42.buttons;
          const push2 = buttons19.push;
          const obj43 = { label: null, IconComponent: null, onPress: null };
          const intl30 = tmp5(tmp2[25]).intl;
          const string6 = intl30.string;
          const t7 = tmp5(tmp2[25]).t;
          if (isGuildStageVoiceResult1) {
            obj43.label = string6(t7["7vb2cc"]);
            obj43.IconComponent = tmp5(tmp2[75]).StageIcon;
            obj43.onPress = function onPress() {
              handleVoiceOrStageChannelConnectPress(channel);
            };
            push2(obj43);
            const buttons20 = obj42.buttons;
            const obj44 = { label: null, IconComponent: null, onPress: null };
            const intl31 = tmp5(tmp2[25]).intl;
            obj44.label = intl31.string(tmp5(tmp2[25]).t.ZXxLQg);
            obj44.IconComponent = tmp5(tmp2[76]).ChatIcon;
            obj44.onPress = function onPress() {
              ActionSheetActionCreatorsDefault.hideActionSheet();
              ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(11582, dependencyMap.paths), { channel });
              hideLaunchPadDefault();
            };
            buttons20.push(obj44);
          } else {
            obj43.label = string6(t7.ZXxLQg);
            obj43.IconComponent = tmp5(tmp2[76]).ChatIcon;
            obj43.onPress = function onPress() {
              handleVoiceOrStageChannelConnectPress(channel);
              ChannelRTCActionCreatorsDefault.updateChatOpen(channel.id, true);
              hideLaunchPadDefault();
            };
            push2(obj43);
          }
          isGuildStageVoiceResult1 = channel.isGuildStageVoice();
        }
        if (tmp134) {
          const buttons21 = obj42.buttons;
          const obj45 = { label: null, IconComponent: null, isDestructive: true, onPress: null };
          const intl32 = tmp5(tmp2[25]).intl;
          obj45.label = intl32.string(tmp5(tmp2[25]).t.saZaRb);
          obj45.IconComponent = tmp5(tmp2[55]).XSmallIcon;
          obj45.onPress = function onPress() {
            return (async () => {
              if (paths === 2) {
                paths = 3;
                throw new TypeError("Generator functions may not be called on executing generators");
              } else if (tmp3 === 3) {
                if (arg0 === 1) {
                  throw value;
                } else if (arg0 === 2) {
                  const obj2 = { value, done: true };
                  return obj2;
                } else {
                  return { value: "JSON", done: null };
                }
              } else {
                try {
                  paths = 2;
                  if (0 === c1) {
                    if (arg0 === 1) {
                      paths = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      paths = 3;
                      const obj3 = { value, done: true };
                      return obj3;
                    } else {
                      c1 = 1;
                      paths = 1;
                      const obj4 = { value: tmp4(paths[23])(paths[80], paths.paths), done: false };
                      return obj4;
                    }
                  } else if (arg0 === 1) {
                    paths = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    paths = 3;
                    const obj = { value, done: true };
                    return obj;
                  } else {
                    value.openEndStageModal(closure_128_0);
                    paths = 3;
                    return { value: "JSON", done: null };
                  }
                } catch (tmp10) {
                  paths = tmp;
                  throw tmp10;
                }
              }
            })();
          };
          buttons21.push(obj45);
        }
        tmp134 = channel.isGuildStageVoice() && stateFromStores6 && canModerateStage;
        if (tmp136) {
          const buttons22 = obj42.buttons;
          const obj46 = { label: null, IconComponent: null, isDestructive: true, onPress: null };
          const intl33 = tmp5(tmp2[25]).intl;
          obj46.label = intl33.string(tmp5(tmp2[25]).t["+78Pfm"]);
          obj46.IconComponent = tmp5(tmp2[81]).FlagIcon;
          obj46.onPress = function onPress() {
            const result = ReportModals.showReportModalForStageChannel(channel);
          };
          buttons22.push(obj46);
        }
        if (obj42.buttons.length > 0) {
          items18.push(obj42);
        }
        if (channel.type === constants5.GUILD_APP) {
          if (null != channel.application_id) {
            const obj47 = { sectionKey: "app-channel", buttons: null };
            const obj48 = { label: null, IconComponent: null, onPress: null };
            const intl40 = tmp5(tmp2[25]).intl;
            obj48.label = intl40.string(tmp5(tmp2[25]).t.ZXxLQg);
            obj48.IconComponent = tmp5(tmp2[76]).ChatIcon;
            obj48.onPress = function onPress() {
              openAppChannelToChatDefault(channel);
              hideLaunchPadDefault();
            };
            const items22 = [obj48];
            obj47.buttons = items22;
            if (tmp139) {
              const buttons23 = obj47.buttons;
              buttons23.push(tmp(tmp2[84])(frameId, userMuted));
            }
            if (null != frameId) {
              const buttons24 = obj47.buttons;
              const obj49 = { label: null, IconComponent: null, onPress: null };
              const intl34 = tmp5(tmp2[25]).intl;
              obj49.label = intl34.string(tmp5(tmp2[25]).t.VkMnR2);
              obj49.IconComponent = tmp5(tmp2[55]).XSmallIcon;
              obj49.onPress = function onPress() {
                const obj = { frameId, exitIfSelected: null };
                const tmp = closeAndExitAppChannelDefault;
                obj.exitIfSelected = useChatLayout.getChatLayout().isChatBesideChannelList;
                tmp(channel, obj);
              };
              buttons24.push(obj49);
            }
            items18.push(obj47);
            tmp139 = null != frameId && null != userMuted;
          }
        }
        if (channel.isSpoilerChannel()) {
          if (stateFromStores9) {
            const obj50 = { sectionKey: "spoiler", buttons: [] };
            const buttons25 = obj50.buttons;
            const obj51 = { label: null, IconComponent: null, onPress: null };
            const intl35 = tmp5(tmp2[25]).intl;
            obj51.label = intl35.string(tmp5(tmp2[25]).t.ix2UVZ);
            obj51.IconComponent = tmp5(tmp2[87]).EyeSlashIcon;
            obj51.onPress = function onPress() {
              GuildActionCreatorsDefault.clearSpoilerAgree(channel.id);
            };
            buttons25.push(obj51);
            items18.push(obj50);
          }
        }
        const obj52 = { sectionKey: "admin-actions", buttons: [] };
        if (!canEditChannel) {
          if (canManageChannel) {
            canManageChannel =
              tmp97(channel.type) || channel.isForumLikeChannel() || channel.isGuildVoice() || channel.isCategory();
            const tmp147 =
              tmp97(channel.type) || channel.isForumLikeChannel() || channel.isGuildVoice() || channel.isCategory();
          }
          if (!canManageChannel) {
            if (setting) {
              const buttons26 = obj52.buttons;
              const obj53 = { label: null, IconComponent: null, onPress: null };
              const intl38 = tmp5(tmp2[25]).intl;
              obj53.label = intl38.string(tmp5(tmp2[25]).t.gFHI3k);
              obj53.IconComponent = tmp5(tmp2[92]).IdIcon;
              obj53.onPress = function onPress() {
                ClipboardUtils.copy(channel.id);
                ToastUtils.presentIdCopied();
              };
              buttons26.push(obj53);
            }
            if (obj52.buttons.length > 0) {
              items18.push(obj52);
            }
            if (obj11.buttons.length > 0) {
              items18.push(obj11);
            }
            if (obj12.buttons.length > 0) {
              items18.push(obj12);
            }
            if (null != tmp67) {
              const obj54 = { sectionKey: "report-call", buttons: null };
              const items23 = [tmp67];
              obj54.buttons = items23;
              items18.push(obj54);
            }
            if (channel.isGroupDM()) {
              const intl39 = tmp5(tmp2[25]).intl;
              const obj55 = { members: channel.recipients.length + 1 };
              let formatToPlainStringResult = intl39.formatToPlainString(tmp5(tmp2[25]).t.ABMKx3, obj55);
            }
            const items24 = [items18.length, setting, onClose];
            const effect = setting.useEffect(() => {
              if (!tmp) {
                onClose();
              }
              tmp = 0 !== items18.length || setting;
            }, items24);
            const obj56 = { value: analyticsLocations, children: null };
            const obj57 = {
              showGradient: true,
              startExpanded: tmp5(tmp2[121]).isMetaQuest(),
              handleDisabled: null,
              header: null,
              children: null,
            };
            ({ hasCover: obj79.handleDisabled, header } = tmp64);
            if (header == null) {
              const obj58 = { icon: tmp29, title: tmpResultResult, subtitle: formatToPlainStringResult };
              header = tmp28(tmp5(tmp2[122]).ActionSheetIconHeader, obj58);
            }
            obj57.header = header;
            obj57.children = items18.map((buttons) => {
              const obj = { hasIcons: true, children: null };
              buttons = buttons.buttons;
              obj.children = buttons.map((onPress, index) => {
                onPress = onPress.onPress;
                let str = "default";
                ({ label, IconComponent, iconStyle, trailing, disableColor } = onPress);
                if (onPress.isDestructive) {
                  str = "danger";
                }
                return closure_1_35(
                  channel(7879).ActionSheetRow,
                  {
                    variant: str,
                    label,
                    icon: closure_1_35(channel(7879).ActionSheetRow.Icon, {
                      IconComponent,
                      style: iconStyle,
                      disableColor,
                    }),
                    trailing,
                    onPress() {
                      if (onPress != null) {
                        tmp();
                      }
                      onClose();
                    },
                  },
                  index,
                );
              });
              return jsx(ActionSheetRow.ActionSheetRow.Group, { hasIcons: true, children: null }, buttons.sectionKey);
            });
            obj56.children = tmp28(tmp5(tmp2[120]).ActionSheet, obj57);
            return tmp28(tmp5(tmp2[95]).AnalyticsLocationProvider, obj56);
          } else {
            const buttons27 = obj52.buttons;
            const intl37 = tmp5(tmp2[25]).intl;
            const string8 = intl37.string;
            const t9 = tmp5(tmp2[25]).t;
            if (isCategoryResult) {
              let string8Result = string8(t9["fUYU+j"]);
            } else {
              string8Result = string8(t9.dEaPc4);
            }
            let obj59 = { label: string8Result, IconComponent: null, onPress: null };
            if (channel.isCategory()) {
              let CopyIcon = tmp5(tmp2[40]).PlusLargeIcon;
            } else {
              CopyIcon = tmp5(tmp2[90]).CopyIcon;
            }
            obj59.IconComponent = CopyIcon;
            obj59.onPress = function onPress() {
              let type;
              if (!channel.isCategory()) {
                type = channel.type;
              }
              guildId = channel.getGuildId();
              const obj = CreateChannelModalActionCreatorsDefault;
              let id;
              if (!channel.isCategory()) {
                id = channel.id;
              }
              obj.open(type, guildId, channel.isCategory() ? channel.id : channel.parent_id, id);
              const tmp3 = channel.isCategory() ? channel.id : channel.parent_id;
            };
            obj59 = buttons27.push(obj59);
            isCategoryResult = channel.isCategory();
          }
        } else {
          const buttons28 = obj52.buttons;
          const intl36 = tmp5(tmp2[25]).intl;
          const string7 = intl36.string;
          let t8 = tmp5(tmp2[25]).t;
          if (isCategoryResult1) {
            let string7Result = string7(t8.zdPFs9);
          } else {
            string7Result = string7(t8["3gUsJb"]);
          }
          const obj60 = {
            label: string7Result,
            IconComponent: tmp5(tmp2[89]).SettingsIcon,
            onPress() {
              ChannelSettingsActionCreatorsDefault.setSection(constants4.OVERVIEW);
              ChannelSettingsActionCreatorsDefault.open(channel.id);
            },
          };
          t8 = buttons28.push(obj60);
          isCategoryResult1 = channel.isCategory();
        }
        tmp136 = channel.isGuildStageVoice() && stateFromStores6 && canConnect;
      } else {
        const buttons29 = obj42.buttons;
        const intl29 = tmp5(tmp2[25]).intl;
        const string5 = intl29.string;
        let t6 = tmp5(tmp2[25]).t;
        if (stateFromStores5) {
          let string5Result = string5(t6.JYF2Oa);
        } else {
          string5Result = string5(t6.LxzNiu);
        }
        const obj61 = {
          label: string5Result,
          IconComponent: tmp5(tmp2[26]).UserCircleIcon,
          onPress() {
            ChannelCollapseActionCreatorsDefault.update(channel.id);
          },
        };
        t6 = buttons29.push(obj61);
      }
      tmp128 = project(channel.type) && !stateFromStores4;
    }
    const intl20 = tmp5(tmp2[25]).intl;
    const string4 = intl20.string;
    const t5 = tmp5(tmp2[25]).t;
    if (stateFromStores1) {
      if (channel.isCategory()) {
        const intl26 = tmp5(tmp2[25]).intl;
        let stringResult1 = intl26.string(tmp5(tmp2[25]).t.olaBeG);
        const buttons30 = obj36.buttons;
        const obj62 = {
          label: stringResult1,
          IconComponent: tmp5(tmp2[67]).BellIcon,
          onPress() {
            const obj2 = {
              guildId: channel.getGuildId(),
              channelId: channel.id,
              settings: { muted: !onClose },
              label: null,
            };
            const NotificationLabel = NotificationSettingsUtils.NotificationLabel;
            obj2.label = NotificationLabel.muted(!onClose);
            const result = NotificationSettingsModalActionCreatorsDefault.updateChannelOverrideSettings(obj2);
          },
        };
        buttons30.push(obj62);
      } else if (!channel.isDM()) {
        if (!channel.isGroupDM()) {
          stringResult1 = string4Result;
          if (channel.isThread()) {
            const intl24 = tmp5(tmp2[25]).intl;
            stringResult1 = intl24.string(tmp5(tmp2[25]).t["Cq/TzF"]);
          }
        }
      }
      const intl25 = tmp5(tmp2[25]).intl;
      stringResult1 = intl25.string(tmp5(tmp2[25]).t["s5/5fm"]);
      string4Result = string4(t5.OYefme);
    } else {
      if (channel.isCategory()) {
        const intl23 = tmp5(tmp2[25]).intl;
        let stringResult2 = intl23.string(tmp5(tmp2[25]).t.pNMCg2);
      } else {
        if (!channel.isDM()) {
          if (!channel.isGroupDM()) {
            stringResult2 = string4Result1;
            if (channel.isThread()) {
              const intl21 = tmp5(tmp2[25]).intl;
              stringResult2 = intl21.string(tmp5(tmp2[25]).t.bUUd8q);
            }
          }
        }
        const intl22 = tmp5(tmp2[25]).intl;
        stringResult2 = intl22.string(tmp5(tmp2[25]).t.LO3kaK);
      }
      const buttons31 = obj36.buttons;
      const obj63 = {
        label: stringResult2,
        IconComponent: tmp5(tmp2[66]).BellSlashIcon,
        onPress() {
          const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
          if (tmp) {
            const obj2 = {
              channelId: channel.id,
              initialRouteName: constants.MUTE,
              source: "channel-long-press-sheet",
            };
            rootNavigationRef.navigate("sidebar", obj2);
          }
          tmp = null != rootNavigationRef && rootNavigationRef.isReady();
        },
      };
      buttons31.push(obj63);
      string4Result1 = string4(t5.tbeRRJ);
    }
    tmp111 = currentGuildId(channel.type) || channel.isCategory() || channel.isForumLikeChannel();
  } else {
    const buttons32 = obj25.buttons;
    const intl13 = tmp5(tmp2[25]).intl;
    const string3 = intl13.string;
    let t4 = tmp5(tmp2[25]).t;
    if (stateFromStores8) {
      let string3Result = string3(t4.vDYmad);
    } else {
      string3Result = string3(t4["uKw3A+"]);
    }
    const obj64 = {
      label: string3Result,
      IconComponent: tmp5(tmp2[52]).PinIcon,
      onPress() {
        OptInChannelsActionCreators.setMessagesFavorite(channel.id, !setting);
      },
    };
    t4 = buttons32.push(obj64);
  }
  const tmp5Result33 = tmp5(tmp2[118]);
  tmp87 = null != remixProject && null != guildId1;
}
const SafetyWarningTypes = fn(10883).SafetyWarningTypes;
const ChannelRecord = fn(5253);
({
  isGuildTextChannelType: closure_9,
  isGuildVocalChannelType: closure_10,
  isReadableType: closure_11,
  isTextChannel: closure_12,
} = ChannelRecord);
const Constants = fn(1071);
({
  AnalyticsObjectTypes: closure_25,
  AnalyticsObjects: closure_26,
  AnalyticsSections: closure_27,
  ChannelSettingsSections: closure_28,
  ChannelTypes: closure_29,
  InstantInviteSources: closure_30,
  NULL_STRING_GUILD_ID: closure_31,
  Permissions: closure_32,
  ZERO_STRING_GUILD_ID: items,
} = Constants);
let closure_34 = fn(10884).ChannelDetailsNavigatorScreens;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/channel/native/ChannelLongPressActionSheet.tsx");

export default function ChannelLongPressActionSheet(arg0) {
  ({ channelId: require, onClose } = arg0);
  let stateFromStores;
  items = [ChannelStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => ChannelStore.getChannel(require));
  const items1 = [stateFromStores, onClose];
  const effect = noop.useEffect(() => {
    if (null == stateFromStores) {
      onClose();
    }
  }, items1);
  let tmp3 = null;
  if (null != stateFromStores) {
    const obj2 = { channel: stateFromStores, onClose };
    tmp3 = <ChannelLongPressActionSheetConnected channel={stateFromStores} onClose={onClose} />;
  }
  return tmp3;
}
