// === Module 15348: GuildActionSheetActions ===

// Module 15348 (GuildActionSheetActions)
import _modDef38 from "module_38" /* 38 */;
import nativeDefault from "native" /* 575 */;
import preloaded_user_settings from "preloaded_user_settings" /* 1197 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import _modDef2683 from "module_2683" /* 2683 */;
import UserSettings from "UserSettings" /* 5062 */;
import UserSettingsProtoActionCreators from "UserSettingsProtoActionCreators" /* 5067 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import useAlertStore from "useAlertStore" /* 5681 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import NicknameUtilsDefault from "NicknameUtils" /* 5854 */;
import ToastUtils from "ToastUtils" /* 5949 */;
import UserSettingsUtils from "UserSettingsUtils" /* 7359 */;
import NotificationSettingsModalActionCreatorsDefault from "NotificationSettingsModalActionCreators" /* 7615 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7661 */;
import ConnectionsUtils from "ConnectionsUtils" /* 7685 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7688 */;
import ClipboardUtils from "ClipboardUtils" /* 7695 */;
import ReportModals from "ReportModals" /* 8312 */;
import GuildAntiRaidTypes from "GuildAntiRaidTypes" /* 8530 */;
import GuildScheduledEventModalActionCreators from "GuildScheduledEventModalActionCreators" /* 9137 */;
import CreateChannelModalActionCreatorsDefault from "CreateChannelModalActionCreators" /* 9192 */;
import useCanCreateAnEventDefault from "useCanCreateAnEvent" /* 9266 */;
import DiscordTagDefault from "DiscordTag" /* 9284 */;
import ChannelListState from "ChannelListState" /* 9779 */;
import useOpenProfileSettingsDefault from "useOpenProfileSettings" /* 10428 */;
import ChannelCollapseActionCreatorsDefault from "ChannelCollapseActionCreators" /* 10886 */;
import isGameOrganizationFullDefault from "isGameOrganizationFull" /* 11563 */;
import useGuildOnboardingAvailableDefault from "useGuildOnboardingAvailable" /* 11922 */;
import OptInOnboardingUtils from "OptInOnboardingUtils" /* 11928 */;
import GuildRoleConnectionsModalActionCreators from "GuildRoleConnectionsModalActionCreators" /* 11943 */;
import useIsServerThemeAvailableForGuildDefault from "useIsServerThemeAvailableForGuild" /* 15349 */;
import markGuildsAsReadDefault from "markGuildsAsRead" /* 15402 */;
import useLinkedGameOrganizationDisplayNounDefault from "useLinkedGameOrganizationDisplayNoun" /* 15407 */;
import GuildAntiRaidModalActionCreators from "GuildAntiRaidModalActionCreators" /* 15415 */;
import noop from "module_19" /* 19 */;
import NewChannelsStore from "NewChannelsStore" /* 9783 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import GuildReadStateStore from "GuildReadStateStore" /* 9076 */;
import GuildRoleStore from "GuildRoleStore" /* 5144 */;
import ReadStateStore from "ReadStateStore" /* 5430 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6097 */;
import UserStore from "UserStore" /* 1389 */;

require = fn;
function HideMutedChannelsOption(guild) {
  guild = guild.guild;
  items = [UserGuildSettingsStore];
  const stateFromStores = guild(504).useStateFromStores(items, () => UserGuildSettingsStore.isGuildCollapsed(guild.id));
  const obj2 = { label: null, value: null, onValueChange: null };
  const intl = guild(1113).intl;
  obj2.label = intl.string(guild(1113).t.UwOLJO);
  obj2.value = stateFromStores;
  obj2.onValueChange = function onValueChange() {
    return ChannelCollapseActionCreatorsDefault.toggleCollapseGuild(guild.id);
  };
  return closure_22(guild(7705).ActionSheetSwitchRow, obj2);
}
function BrowseChannelsOption(guild) {
  guild = guild.guild;
  const tmp2 = useGuildOnboardingAvailableDefault(guild);
  const result = guild(5269).useIsDismissibleContentDismissed_UNSAFE(guild(5070).DismissibleContent.CHANNEL_BROWSER_NEW_BADGE_NUX);
  let obj = guild(5269);
  items = [ReadStateStore];
  const stateFromStores = guild(504).useStateFromStores(items, () => ReadStateStore.hasUnread(guild.id, ReadStateTypes.GUILD_ONBOARDING_QUESTION));
  const obj2 = guild(504);
  const items1 = [NewChannelsStore];
  const items2 = [guild.id];
  const stateFromStores1 = guild(504).useStateFromStores(items1, () => NewChannelsStore.getNewChannelIds(guild.id).size > ChannelListState.MAX_NEW_CHANNELS_TO_SHOW);
  const features = guild.features;
  const callback = noop.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(11921, dependencyMap.paths), { guildId: guild.id }, closure_19);
  }, items2);
  if (!features.has(constants2.COMMUNITY)) {
    return null;
  } else {
    if (result) {
      if (!stateFromStores) {
        let tmp8Result2 = null;
      }
      const obj4 = { trailing: tmp8Result2, onPress: callback, label: null };
      const intl = tmp3(1113).intl;
      const string = intl.string;
      let h9mGOP = tmp3(1113).t;
      if (tmp2) {
        h9mGOP = h9mGOP.h9mGOP;
        let stringResult = string(h9mGOP);
      } else {
        stringResult = string(h9mGOP.et6wav);
      }
      obj4.label = stringResult;
      closure_22(tmp9, obj4);
    }
    tmp8Result2 = closure_22(tmp3(13242).NewBadge, {});
  }
  const obj3 = guild(504);
}
function ChangeIdentityOption(arg0) {
  ({ guild, user } = arg0);
  const tmp = closure_24();
  const nickname = NicknameUtilsDefault.getNickname(guild.id, undefined, user);
  _require = useOpenProfileSettingsDefault({ guild, analyticsLocations: useAnalyticsLocationsDefault(AnalyticsLocationDefault.GUILD_SETTINGS).analyticsLocations });
  const intl = require("util").intl;
  const features = guild.features;
  const hasItem = features.has(constants2.HUB);
  const t = require("util").t;
  const obj2 = { label: intl.string(hasItem ? t["+MWrWt"] : t["PKQB/H"]), subLabel: null, onPress: null };
  let tmp9 = nickname;
  if (null != user) {
    tmp9 = nickname;
    if (user.hasAvatarForGuild(guild.id)) {
      const obj3 = { style: tmp.identitySublabel, children: null };
      const obj4 = { size: tmp7(1188).AvatarSizes.SIZE_16, style: tmp.guildServerAvatar, user, guildId: guild.id };
      items = [closure_22(tmp7(1188).Avatar, obj4), ];
      const obj9 = { user, nick: nickname, usernameStyle: null, discriminatorStyle: null, nicknameStyle: null };
      ({ identityName: obj5.usernameStyle, identityName: obj5.discriminatorStyle, identityName: obj5.nicknameStyle } = tmp);
      items[1] = closure_22(DiscordTagDefault, obj9);
      obj3.children = items;
      tmp9 = closure_23(View, obj3);
    }
  }
  obj2.subLabel = tmp9;
  obj2.onPress = function onPress() {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    closure_0();
  };
  return closure_22(require("ActionSheetRow").ActionSheetRow, obj2);
}
function GuildThemePreferenceOption(guild) {
  guild = guild.guild;
  const tmp2 = useIsServerThemeAvailableForGuildDefault(guild.id, "GuildActionSheetActions");
  items = [UserSettingsProtoStore];
  const items1 = [guild.id];
  [][0] = guild.id;
  const stateFromStores = guild(504).useStateFromStores(items, () => UserSettingsProtoStore.resolveGuildThemeSourcePreference(guild.id), items1);
  let tmp6 = null;
  if (tmp2) {
    const obj2 = { label: null, value: null, onValueChange: null };
    const intl = tmp3(1113).intl;
    obj2.label = intl.string(tmp3(1113).t.CFzDOG);
    obj2.value = stateFromStores === tmp3(1197).GuildThemeSourcePreference.GUILD;
    obj2.onValueChange = tmp5;
    tmp6 = closure_22(tmp3(7705).ActionSheetSwitchRow, obj2);
  }
  return tmp6;
}
function ServerTagOption(guild) {
  guild = guild.guild;
  const tmp = closure_24();
  [][0] = guild.id;
  const result = guild(9238).canViewMobileServerTag(guild.id);
  if (result) {
    const profile = guild.profile;
    let badge;
    if (profile != null) {
      badge = profile.badge;
    }
    const guildTagBadgeUrl = tmp2(8705).getGuildTagBadgeUrl(guild.id, badge, GuildTagBadgeSize.SIZE_16);
    let obj2 = { style: tmp.serverTagLabel, children: null };
    const profile2 = guild.profile;
    let tag;
    if (profile2 != null) {
      tag = profile2.tag;
    }
    const obj3 = { label: null, onPress: null };
    const obj4 = { accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null };
    const obj5 = { guildTag: tag, guildBadge: guildTagBadgeUrl, badgeSize: GuildTagBadgeSize.SIZE_16 };
    obj4.children = closure_22(tmp2(9366).BaseGuildTagChiplet, obj5);
    items = [closure_22(View, obj4), ];
    const obj6 = { variant: "heading-sm/semibold", color: "mobile-text-heading-primary", children: null };
    const intl = tmp2(1113).intl;
    obj6.children = intl.string(tmp2(1113).t["2QmKZ2"]);
    items[1] = closure_22(tmp2(5759).Text, obj6);
    obj2.children = items;
    obj3.label = closure_23(View, obj2);
    obj3.onPress = tmp5;
    return closure_22(tmp2(7705).ActionSheetRow, obj3);
  } else {
    return null;
  }
  let obj = guild(9238);
}
class RestrictedGuildPrivacyOption {
  constructor(arg0) {
    guild = global.guild;
    RestrictedGuildIds = guild(closure_2[45]).RestrictedGuildIds;
    setting = RestrictedGuildIds.useSetting();
    hasItem = setting.includes(guild.id);
    tmp2 = jsx;
    obj1 = { label: null, subLabel: null, value: null, onValueChange: null };
    intl = guild(closure_2[20]).intl;
    obj1.label = intl.string(guild(closure_2[20]).t.KXNTgb);
    features = guild.features;
    hasItem1 = features.has(GuildFeatures.HUB);
    intl2 = guild(closure_2[20]).intl;
    string = intl2.string;
    t = guild(closure_2[20]).t;
    if (hasItem1) {
      stringResult = string(t["2YwzGs"]);
    } else {
      stringResult = string(t.jMFSQV);
    }
    obj1.subLabel = stringResult;
    obj1.value = !hasItem;
    obj1.onValueChange = function handleRestrictedGuildChange(arg0) {
      const sanitizedRestrictedGuilds = UserSettingsUtils.getSanitizedRestrictedGuilds();
      if (arg0) {
        sanitizedRestrictedGuilds.delete(guild.id);
      } else {
        sanitizedRestrictedGuilds.add(guild.id);
      }
      const RestrictedGuildIds = UserSettings.RestrictedGuildIds;
      RestrictedGuildIds.updateSetting(Array.from(sanitizedRestrictedGuilds));
    };
    return tmp2(guild(closure_2[19]).ActionSheetSwitchRow, obj1);
  }
}
class NotificationAction {
  constructor(arg0) {
    guild = global.guild;
    obj = { label: null, onPress: null };
    intl = guild(closure_2[20]).intl;
    obj.label = intl.string(guild(closure_2[20]).t.HcoRu0);
    obj.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      NotificationSettingsModalActionCreatorsDefault.open(guild.id);
    };
    return jsx(guild(closure_2[19]).ActionSheetRow, obj);
  }
}
const View = fn(17).View;
const GuildRecord = fn(5105);
({ isGuildOwner: metroImportDefault, getGuildIconURL: closure_8 } = GuildRecord);
const Constants = fn(1071);
({ ChannelTypes: closure_14, GuildFeatures: closure_15, AnalyticsSections: closure_16, AVATAR_MAX_SIZE: closure_17, Fonts } = Constants);
let closure_18 = fn(11555).GameOrganizationInviteSources;
let closure_19 = fn(7460).CHANNELS_AND_ROLES_MODAL_KEY;
const GuildTagBadgeSize = fn(8433).GuildTagBadgeSize;
const ReadStateTypes = fn(6098).ReadStateTypes;
const jsxProd = fn(21);
({ jsx: closure_22, jsxs: closure_23 } = jsxProd);
const createStyles = fn(5238);
let obj2 = { guildServerAvatar: { marginRight: 4 }, identityName: { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT, fontFamily: Fonts.PRIMARY_MEDIUM, fontSize: 12 }, identitySublabel: { flexDirection: "row" }, serverTagLabel: null };
let obj3 = { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT, fontFamily: Fonts.PRIMARY_MEDIUM, fontSize: 12 };
obj2.serverTagLabel = { flexDirection: "row", alignItems: "center", columnGap: nativeDefault.space.PX_8 };
let closure_24 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/guild_action_sheet/native/components/GuildActionSheetActions.tsx");

export { RestrictedGuildPrivacyOption };
export { NotificationAction };
export function GuildUnreadAction(guild) {
  guild = guild.guild;
  items = [GuildReadStateStore];
  const items1 = [guild];
  const stateFromStores = guild(504).useStateFromStores(items, () => GuildReadStateStore.getGuildHasUnreadIgnoreMuted(guild.id), items1);
  const obj2 = { label: null, onPress: null, disabled: null };
  const intl = guild(1113).intl;
  obj2.label = intl.string(guild(1113).t.e6RscS);
  obj2.onPress = function onPress() {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    items = [guild.id];
    markGuildsAsReadDefault(items, constants3.GUILD_POPOUT);
  };
  obj2.disabled = !stateFromStores;
  const children = [closure_22(guild(7705).ActionSheetRow, obj2), ];
  const features = guild.features;
  let tmp3Result = null;
  if (features.has(constants2.COMMUNITY)) {
    const obj3 = { guild };
    tmp3Result = closure_22(BrowseChannelsOption, obj3);
  }
  children[1] = tmp3Result;
  return closure_23(guild(7705).ActionSheetRow.Group, { hasIcons: false, children });
}
export function GuildActionSheetPrimaryActions(guild) {
  guild = guild.guild;
  let obj = guild(15403);
  const tmp3 = useCanCreateAnEventDefault(guild.id);
  items = [GuildRoleStore];
  const items1 = [];
  const stateFromStores = guild(504).useStateFromStores(items, () => ConnectionsUtils.isVerifiedRolesChannelVisible(GuildRoleStore.getSortedRoles(guild.id)));
  if (obj.useGuildActionSheetPermissions(guild).canManageChannels) {
    const obj3 = { label: null, onPress: null };
    const intl = tmp(1113).intl;
    obj3.label = intl.string(tmp(1113).t["fUYU+j"]);
    obj3.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      CreateChannelModalActionCreatorsDefault.open(null, guild.id, null, null);
    };
    items1.push(closure_22(tmp(7705).ActionSheetRow, obj3));
    const obj4 = { label: null, onPress: null };
    const intl2 = tmp(1113).intl;
    obj4.label = intl2.string(tmp(1113).t["ISN+NM"]);
    obj4.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      CreateChannelModalActionCreatorsDefault.open(constants.GUILD_CATEGORY, guild.id, null, null);
    };
    items1.push(closure_22(tmp(7705).ActionSheetRow, obj4));
  }
  if (tmp3) {
    const obj5 = { label: null, onPress: null };
    const intl3 = tmp(1113).intl;
    obj5.label = intl3.string(tmp(1113).t["60lJ0C"]);
    obj5.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      const result = GuildScheduledEventModalActionCreators.openCreateOrEditGuildEventModal(guild, {});
    };
    items1.push(closure_22(tmp(7705).ActionSheetRow, obj5));
  }
  if (stateFromStores) {
    const obj6 = { label: null, onPress: null };
    const intl4 = tmp(1113).intl;
    obj6.label = intl4.string(tmp(1113).t.ghtnss);
    obj6.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      const result = GuildRoleConnectionsModalActionCreators.openGuildRoleConnectionsModal({
        guildId: guild.id,
        onClose() {

        }
      });
    };
    items1.push(closure_22(tmp(7705).ActionSheetRow, obj6));
  }
  let tmp12 = null;
  if (0 !== items1.length) {
    const obj7 = { hasIcons: false, children: items1.map((children, index) => closure_1_22(React.Fragment, { children }, index)) };
    tmp12 = closure_22(tmp(7705).ActionSheetRow.Group, obj7);
  }
  return tmp12;
}
export function GuildActionSheetGameOrganizationActions(guild) {
  guild = guild.guild;
  const isLinkedGameOrganizationInvitable = guild(12141).useIsLinkedGameOrganizationInvitable(guild, "guild_action_sheet");
  let obj = guild(12141);
  let id = null;
  if (isLinkedGameOrganizationInvitable) {
    id = guild.id;
  }
  const data = guild(15404).useLinkedGameOrganization(id).data;
  const tmp6 = useLinkedGameOrganizationDisplayNounDefault(guild.id);
  if (isLinkedGameOrganizationInvitable) {
    const tmp7 = null != data && isGameOrganizationFullDefault(data);
    const obj3 = { label: null, subLabel: null, disabled: null, onPress: null };
    const intl = tmp(1113).intl;
    const obj4 = { displayNoun: tmp6 };
    obj3.label = intl.formatToPlainString(_modDef2683.EnTIIr, obj4);
    let gameOrganizationFullSubLabel;
    if (tmp7) {
      gameOrganizationFullSubLabel = tmp(12146).getGameOrganizationFullSubLabel(data, tmp6);
      const tmpResult = tmp(12146);
    }
    const obj5 = { hasIcons: false, children: null };
    obj3.subLabel = gameOrganizationFullSubLabel;
    obj3.disabled = tmp7;
    obj3.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(15408, dependencyMap.paths), "GameOrganizationInviteActionSheet", { guildId: guild.id, source: constants.GUILD_ACTION_SHEET });
    };
    obj5.children = closure_22(tmp(7705).ActionSheetRow, obj3);
    return closure_22(tmp(7705).ActionSheetRow.Group, obj5);
  } else {
    return null;
  }
  const obj2 = guild(15404);
}
export function handleLeaveServer(guild) {
  ActionSheetActionCreatorsDefault.hideActionSheet();
  const lazyResult = noop.lazy(() => guild(paths[29])(paths[62], paths.paths));
  useAlertStore.openAlert("guild-action-sheet-leave-server", experimental_accessibilityOrder(lazyResult, { guild }));
}
export function GuildActionSheetDirectoryActions(guild) {
  guild = guild.guild;
  const currentUser = UserStore.getCurrentUser();
  _modDef38(null != currentUser, "GuildActionSheetDirectoryActions: user cannot be undefined");
  items = [];
  items.push(closure_22(NotificationAction, { guild }));
  items.push(closure_22(ChangeIdentityOption, { guild, user: currentUser }));
  items.push(closure_22(RestrictedGuildPrivacyOption, { guild }));
  const tmp4 = closure_7(guild, currentUser);
  const messageRequestPrivacyOption = guild(15347).useMessageRequestPrivacyOption({ guild });
  if (null != messageRequestPrivacyOption) {
    items.push(messageRequestPrivacyOption);
  }
  if (tmp4) {
    let tmp5Result = null;
    if (0 !== items.length) {
      const obj2 = { hasIcons: false, children: items.map((children, index) => closure_1_22(React.Fragment, { children }, index)) };
      tmp5Result = closure_22(tmp9(7705).ActionSheetRow.Group, obj2);
    }
    return tmp5Result;
  } else {
    const features = guild.features;
    const hasItem = features.has(constants2.HUB);
    const intl = tmp9(1113).intl;
    const string = intl.string;
    let t = tmp9(1113).t;
    if (hasItem) {
      let stringResult = string(t.Dv8gFT);
    } else {
      stringResult = string(t.J2TBi3);
    }
    const obj3 = {
      label: stringResult,
      variant: "danger",
      onPress() {
          ActionSheetActionCreatorsDefault.hideActionSheet();
          const lazyResult = noop.lazy(() => guild(paths[29])(paths[62], paths.paths));
          useAlertStore.openAlert("guild-action-sheet-leave-server", experimental_accessibilityOrder(lazyResult, { guild }));
        }
    };
    t = items.push(closure_22(tmp9(7705).ActionSheetRow, obj3));
  }
  let obj = guild(15347);
}
export function GuildActionSheetSecondaryActions(guild) {
  guild = guild.guild;
  const currentUser = UserStore.getCurrentUser();
  const tmp2 = closure_7(guild, currentUser);
  const canReportRaid = guild(10915).useCanReportRaid(guild);
  let obj = guild(10915);
  const guildIncidentsState = guild(10914).useGuildIncidentsState(guild.id);
  items = [];
  ({ shouldShowIncidentActions, isUnderLockdown } = guildIncidentsState);
  let obj2 = guild(10914);
  const optInEnabledForGuild = guild(9082).useOptInEnabledForGuild(guild.id);
  items.push(closure_22(ChangeIdentityOption, { guild, user: currentUser }));
  items.push(closure_22(GuildThemePreferenceOption, { guild }));
  items.push(closure_22(ServerTagOption, { guild }));
  const features = guild.features;
  if (features.has(constants2.COMMUNITY)) {
    const obj4 = { label: null, value: null, onValueChange: null };
    const intl = tmp3(1113).intl;
    obj4.label = intl.string(tmp3(1113).t.FB2ZZV);
    obj4.value = !optInEnabledForGuild;
    obj4.onValueChange = function onValueChange() {
      return OptInOnboardingUtils.toggleShowAllChannels(guild.id);
    };
    items.push(closure_22(tmp3(7705).ActionSheetSwitchRow, obj4));
  }
  items.push(closure_22(HideMutedChannelsOption, { guild }));
  items.push(closure_22(RestrictedGuildPrivacyOption, { guild }));
  const obj3 = guild(9082);
  const messageRequestPrivacyOption = guild(15347).useMessageRequestPrivacyOption({ guild });
  if (null != messageRequestPrivacyOption) {
    items.push(messageRequestPrivacyOption);
  }
  if (canReportRaid) {
    const obj5 = { label: null, onPress: null };
    const intl2 = tmp3(1113).intl;
    obj5.label = intl2.string(tmp3(1113).t.cswId3);
    obj5.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      GuildAntiRaidModalActionCreators.openReportRaidModal(guild.id);
    };
    items.push(closure_22(tmp3(7705).ActionSheetRow, obj5));
  }
  if (!tmp2) {
    const obj6 = { label: null, onPress: null };
    const intl3 = tmp3(1113).intl;
    obj6.label = intl3.string(tmp3(1113).t.Aen9eh);
    obj6.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      const result = ReportModals.showReportModalForGuild(guild);
    };
    items.push(closure_22(tmp3(7705).ActionSheetRow, obj6));
  }
  if (!shouldShowIncidentActions) {
    if (tmp2) {
      let tmp8Result = null;
      if (0 !== items.length) {
        const obj7 = { hasIcons: false, children: items.map((children, index) => closure_1_22(React.Fragment, { children }, index)) };
        tmp8Result = closure_22(tmp3(7705).ActionSheetRow.Group, obj7);
      }
      return tmp8Result;
    } else {
      const features2 = guild.features;
      const hasItem = features2.has(constants2.HUB);
      const intl5 = tmp3(1113).intl;
      const string2 = intl5.string;
      let t2 = tmp3(1113).t;
      if (hasItem) {
        let string2Result = string2(t2.Dv8gFT);
      } else {
        string2Result = string2(t2.J2TBi3);
      }
      const obj8 = {
        label: string2Result,
        variant: "danger",
        onPress() {
              ActionSheetActionCreatorsDefault.hideActionSheet();
              const lazyResult = noop.lazy(() => guild(paths[29])(paths[62], paths.paths));
              useAlertStore.openAlert("guild-action-sheet-leave-server", experimental_accessibilityOrder(lazyResult, { guild }));
            }
      };
      t2 = items.push(closure_22(tmp3(7705).ActionSheetRow, obj8));
    }
  } else {
    const intl4 = tmp3(1113).intl;
    const string = intl4.string;
    let t = tmp3(1113).t;
    if (isUnderLockdown) {
      let stringResult = string(t["+tSVi3"]);
    } else {
      stringResult = string(t.EPlEdu);
    }
    const obj9 = {
      label: stringResult,
      variant: "danger",
      onPress() {
          ActionSheetActionCreatorsDefault.hideActionSheet();
          const obj2 = { source: GuildAntiRaidTypes.GuildIncidentActionSources.GUILD_PROFILE };
          ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12481, dependencyMap.paths), "GuildIncidentActionsActionSheet", { guild, analyticsData: obj2 });
        }
    };
    t = items.push(closure_22(tmp3(7705).ActionSheetRow, obj9));
  }
  const tmp3Result = guild(15347);
}
export function GuildDeveloperOptionAction(guild) {
  guild = guild.guild;
  const DeveloperMode = guild(5062).DeveloperMode;
  if (DeveloperMode.useSetting()) {
    items = [];
    let obj = { label: null, onPress: null };
    const intl = tmp(1113).intl;
    obj.label = intl.string(tmp(1113).t["94lLD7"]);
    obj.onPress = function onPress() {
      ClipboardUtils.copy(guild.id);
      ToastUtils.presentIdCopied();
    };
    items.push(closure_22(tmp(7705).ActionSheetRow, obj));
    if (null != guild.icon) {
      let obj2 = { label: null, onPress: null };
      const intl2 = tmp(1113).intl;
      obj2.label = intl2.string(tmp(1113).t["7H30wR"]);
      obj2.onPress = function onPress() {
        const tmp = React5(guild, closure_2_17, true);
        if (null != tmp) {
          ClipboardUtils.copy(tmp);
          ToastUtils.presentLinkCopied();
        }
      };
      items.push(closure_22(tmp(7705).ActionSheetRow, obj2));
    }
    if (null != guild.banner) {
      let obj3 = { label: null, onPress: null };
      const intl3 = tmp(1113).intl;
      obj3.label = intl3.string(tmp(1113).t["2FoUnk"]);
      obj3.onPress = function onPress() {
        const guildBannerURL = AvatarUtilsDefault.getGuildBannerURL({ id: guild.id, banner: guild.banner }, true);
        if (null != guildBannerURL) {
          ClipboardUtils.copy(guildBannerURL);
          ToastUtils.presentLinkCopied();
        }
        const obj2 = { id: guild.id, banner: guild.banner };
      };
      items.push(closure_22(tmp(7705).ActionSheetRow, obj3));
    }
    let obj4 = { hasIcons: false, title: null, children: null };
    const intl4 = tmp(1113).intl;
    obj4.title = intl4.string(tmp(1113).t.ObIb1Q);
    obj4.children = items.map((children, index) => closure_1_22(React.Fragment, { children }, index));
    return closure_22(tmp(7705).ActionSheetRow.Group, obj4);
  } else {
    return null;
  }
}