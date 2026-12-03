// === Module 15027: GuildActionSheetActions ===

// Module 15027 (GuildActionSheetActions)
import _modDef38 from "module_38" /* 38 */;
import nativeDefault from "native" /* 575 */;
import preloaded_user_settings from "preloaded_user_settings" /* 1196 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1414 */;
import asyncRequireImpl from "asyncRequireImpl" /* 2122 */;
import _modDef2706 from "module_2706" /* 2706 */;
import UserSettings from "UserSettings" /* 4976 */;
import UserSettingsProtoActionCreators from "UserSettingsProtoActionCreators" /* 4981 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5579 */;
import useAlertStore from "useAlertStore" /* 5592 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5717 */;
import NicknameUtilsDefault from "NicknameUtils" /* 5765 */;
import ToastUtils from "ToastUtils" /* 5858 */;
import UserSettingsUtils from "UserSettingsUtils" /* 7264 */;
import NotificationSettingsModalActionCreatorsDefault from "NotificationSettingsModalActionCreators" /* 7520 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7566 */;
import ConnectionsUtils from "ConnectionsUtils" /* 7590 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7593 */;
import ClipboardUtils from "ClipboardUtils" /* 7599 */;
import ReportModals from "ReportModals" /* 8213 */;
import GuildAntiRaidTypes from "GuildAntiRaidTypes" /* 8430 */;
import GuildScheduledEventModalActionCreators from "GuildScheduledEventModalActionCreators" /* 9037 */;
import CreateChannelModalActionCreatorsDefault from "CreateChannelModalActionCreators" /* 9092 */;
import useCanCreateAnEventDefault from "useCanCreateAnEvent" /* 9166 */;
import DiscordTagDefault from "DiscordTag" /* 9184 */;
import ChannelListState from "ChannelListState" /* 9683 */;
import useOpenProfileSettingsDefault from "useOpenProfileSettings" /* 10215 */;
import ChannelCollapseActionCreatorsDefault from "ChannelCollapseActionCreators" /* 10663 */;
import isGameOrganizationFullDefault from "isGameOrganizationFull" /* 11337 */;
import useGuildOnboardingAvailableDefault from "useGuildOnboardingAvailable" /* 11678 */;
import OptInOnboardingUtils from "OptInOnboardingUtils" /* 11684 */;
import GuildRoleConnectionsModalActionCreators from "GuildRoleConnectionsModalActionCreators" /* 11699 */;
import useCanInviteToLinkedGameOrganizationDefault from "useCanInviteToLinkedGameOrganization" /* 11893 */;
import useIsServerThemeAvailableForGuildDefault from "useIsServerThemeAvailableForGuild" /* 15029 */;
import markGuildsAsReadDefault from "markGuildsAsRead" /* 15082 */;
import GuildAntiRaidModalActionCreators from "GuildAntiRaidModalActionCreators" /* 15093 */;
import noop from "module_19" /* 19 */;
import GameOrganizationStore from "GameOrganizationStore" /* 15028 */;
import NewChannelsStore from "NewChannelsStore" /* 9687 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1232 */;
import GuildReadStateStore from "GuildReadStateStore" /* 8976 */;
import GuildRoleStore from "GuildRoleStore" /* 5057 */;
import ReadStateStore from "ReadStateStore" /* 5344 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6006 */;
import UserStore from "UserStore" /* 1388 */;

require = fn;
function HideMutedChannelsOption(guild) {
  guild = guild.guild;
  items = [UserGuildSettingsStore];
  const stateFromStores = guild(504).useStateFromStores(items, () => UserGuildSettingsStore.isGuildCollapsed(guild.id));
  const obj2 = { label: null, value: null, onValueChange: null };
  const intl = guild(1112).intl;
  obj2.label = intl.string(guild(1112).t.UwOLJO);
  obj2.value = stateFromStores;
  obj2.onValueChange = function onValueChange() {
    return ChannelCollapseActionCreatorsDefault.toggleCollapseGuild(guild.id);
  };
  return closure_23(guild(7609).ActionSheetSwitchRow, obj2);
}
function BrowseChannelsOption(guild) {
  guild = guild.guild;
  const tmp2 = useGuildOnboardingAvailableDefault(guild);
  const result = guild(5183).useIsDismissibleContentDismissed_UNSAFE(guild(4984).DismissibleContent.CHANNEL_BROWSER_NEW_BADGE_NUX);
  let obj = guild(5183);
  items = [ReadStateStore];
  const stateFromStores = guild(504).useStateFromStores(items, () => ReadStateStore.hasUnread(guild.id, ReadStateTypes.GUILD_ONBOARDING_QUESTION));
  const obj2 = guild(504);
  const items1 = [NewChannelsStore];
  const items2 = [guild.id];
  const stateFromStores1 = guild(504).useStateFromStores(items1, () => NewChannelsStore.getNewChannelIds(guild.id).size > ChannelListState.MAX_NEW_CHANNELS_TO_SHOW);
  const features = guild.features;
  const callback = noop.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(11677, dependencyMap.paths), { guildId: guild.id }, closure_20);
  }, items2);
  if (!features.has(constants2.COMMUNITY)) {
    return null;
  } else {
    if (result) {
      if (!stateFromStores) {
        let tmp8Result2 = null;
      }
      const obj4 = { trailing: tmp8Result2, onPress: callback, label: null };
      const intl = tmp3(1112).intl;
      const string = intl.string;
      let h9mGOP = tmp3(1112).t;
      if (tmp2) {
        h9mGOP = h9mGOP.h9mGOP;
        let stringResult = string(h9mGOP);
      } else {
        stringResult = string(h9mGOP.et6wav);
      }
      obj4.label = stringResult;
      closure_23(tmp9, obj4);
    }
    tmp8Result2 = closure_23(tmp3(13001).NewBadge, {});
  }
  const obj3 = guild(504);
}
function ChangeIdentityOption(arg0) {
  ({ guild, user } = arg0);
  const tmp = closure_25();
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
      const obj4 = { size: tmp7(1187).AvatarSizes.SIZE_16, style: tmp.guildServerAvatar, user, guildId: guild.id };
      items = [closure_23(tmp7(1187).Avatar, obj4), ];
      const obj9 = { user, nick: nickname, usernameStyle: null, discriminatorStyle: null, nicknameStyle: null };
      ({ identityName: obj5.usernameStyle, identityName: obj5.discriminatorStyle, identityName: obj5.nicknameStyle } = tmp);
      items[1] = closure_23(DiscordTagDefault, obj9);
      obj3.children = items;
      tmp9 = closure_24(View, obj3);
    }
  }
  obj2.subLabel = tmp9;
  obj2.onPress = function onPress() {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    closure_0();
  };
  return closure_23(require("ActionSheetRow").ActionSheetRow, obj2);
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
    const intl = tmp3(1112).intl;
    obj2.label = intl.string(tmp3(1112).t.CFzDOG);
    obj2.value = stateFromStores === tmp3(1196).GuildThemeSourcePreference.GUILD;
    obj2.onValueChange = tmp5;
    tmp6 = closure_23(tmp3(7609).ActionSheetSwitchRow, obj2);
  }
  return tmp6;
}
function ServerTagOption(guild) {
  guild = guild.guild;
  const tmp = closure_25();
  [][0] = guild.id;
  const result = guild(9138).canViewMobileServerTag(guild.id);
  if (result) {
    const profile = guild.profile;
    let badge;
    if (profile != null) {
      badge = profile.badge;
    }
    const guildTagBadgeUrl = tmp2(8604).getGuildTagBadgeUrl(guild.id, badge, GuildTagBadgeSize.SIZE_16);
    let obj2 = { style: tmp.serverTagLabel, children: null };
    const profile2 = guild.profile;
    let tag;
    if (profile2 != null) {
      tag = profile2.tag;
    }
    const obj3 = { label: null, onPress: null };
    const obj4 = { accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null };
    const obj5 = { guildTag: tag, guildBadge: guildTagBadgeUrl, badgeSize: GuildTagBadgeSize.SIZE_16 };
    obj4.children = closure_23(tmp2(9266).BaseGuildTagChiplet, obj5);
    items = [closure_23(View, obj4), ];
    const obj6 = { variant: "heading-sm/semibold", color: "mobile-text-heading-primary", children: null };
    const intl = tmp2(1112).intl;
    obj6.children = intl.string(tmp2(1112).t["2QmKZ2"]);
    items[1] = closure_23(tmp2(5670).Text, obj6);
    obj2.children = items;
    obj3.label = closure_24(View, obj2);
    obj3.onPress = tmp5;
    return closure_23(tmp2(7609).ActionSheetRow, obj3);
  } else {
    return null;
  }
  let obj = guild(9138);
}
class RestrictedGuildPrivacyOption {
  constructor(arg0) {
    guild = global.guild;
    RestrictedGuildIds = guild(closure_2[46]).RestrictedGuildIds;
    setting = RestrictedGuildIds.useSetting();
    hasItem = setting.includes(guild.id);
    tmp2 = jsx;
    obj1 = { label: null, subLabel: null, value: null, onValueChange: null };
    intl = guild(closure_2[21]).intl;
    obj1.label = intl.string(guild(closure_2[21]).t.KXNTgb);
    features = guild.features;
    hasItem1 = features.has(GuildFeatures.HUB);
    intl2 = guild(closure_2[21]).intl;
    string = intl2.string;
    t = guild(closure_2[21]).t;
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
    return tmp2(guild(closure_2[20]).ActionSheetSwitchRow, obj1);
  }
}
class NotificationAction {
  constructor(arg0) {
    guild = global.guild;
    obj = { label: null, onPress: null };
    intl = guild(closure_2[21]).intl;
    obj.label = intl.string(guild(closure_2[21]).t.HcoRu0);
    obj.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      NotificationSettingsModalActionCreatorsDefault.open(guild.id);
    };
    return jsx(guild(closure_2[20]).ActionSheetRow, obj);
  }
}
const View = fn(17).View;
const GuildRecord = fn(5018);
({ isGuildOwner: closure_8, getGuildIconURL: closure_9 } = GuildRecord);
const Constants = fn(1071);
({ ChannelTypes: closure_15, GuildFeatures: closure_16, AnalyticsSections: closure_17, AVATAR_MAX_SIZE: closure_18, Fonts } = Constants);
let closure_19 = fn(11329).GameOrganizationInviteSources;
let closure_20 = fn(7365).CHANNELS_AND_ROLES_MODAL_KEY;
const GuildTagBadgeSize = fn(8333).GuildTagBadgeSize;
const ReadStateTypes = fn(6007).ReadStateTypes;
const jsxProd = fn(21);
({ jsx: closure_23, jsxs: closure_24 } = jsxProd);
const createStyles = fn(5151);
let obj2 = { guildServerAvatar: { marginRight: 4 }, identityName: { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT, fontFamily: Fonts.PRIMARY_MEDIUM, fontSize: 12 }, identitySublabel: { flexDirection: "row" }, serverTagLabel: null };
let obj3 = { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT, fontFamily: Fonts.PRIMARY_MEDIUM, fontSize: 12 };
obj2.serverTagLabel = { flexDirection: "row", alignItems: "center", columnGap: nativeDefault.space.PX_8 };
let closure_25 = createStyles.createStyles(obj2);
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
  const intl = guild(1112).intl;
  obj2.label = intl.string(guild(1112).t.e6RscS);
  obj2.onPress = function onPress() {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    items = [guild.id];
    markGuildsAsReadDefault(items, constants3.GUILD_POPOUT);
  };
  obj2.disabled = !stateFromStores;
  const children = [closure_23(guild(7609).ActionSheetRow, obj2), ];
  const features = guild.features;
  let tmp3Result = null;
  if (features.has(constants2.COMMUNITY)) {
    const obj3 = { guild };
    tmp3Result = closure_23(BrowseChannelsOption, obj3);
  }
  children[1] = tmp3Result;
  return closure_24(guild(7609).ActionSheetRow.Group, { hasIcons: false, children });
}
export function GuildActionSheetPrimaryActions(guild) {
  guild = guild.guild;
  let obj = guild(15083);
  const tmp3 = useCanCreateAnEventDefault(guild.id);
  items = [GuildRoleStore];
  const items1 = [];
  const stateFromStores = guild(504).useStateFromStores(items, () => ConnectionsUtils.isVerifiedRolesChannelVisible(GuildRoleStore.getSortedRoles(guild.id)));
  if (obj.useGuildActionSheetPermissions(guild).canManageChannels) {
    const obj3 = { label: null, onPress: null };
    const intl = tmp(1112).intl;
    obj3.label = intl.string(tmp(1112).t["fUYU+j"]);
    obj3.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      CreateChannelModalActionCreatorsDefault.open(null, guild.id, null, null);
    };
    items1.push(closure_23(tmp(7609).ActionSheetRow, obj3));
    const obj4 = { label: null, onPress: null };
    const intl2 = tmp(1112).intl;
    obj4.label = intl2.string(tmp(1112).t["ISN+NM"]);
    obj4.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      CreateChannelModalActionCreatorsDefault.open(constants.GUILD_CATEGORY, guild.id, null, null);
    };
    items1.push(closure_23(tmp(7609).ActionSheetRow, obj4));
  }
  if (tmp3) {
    const obj5 = { label: null, onPress: null };
    const intl3 = tmp(1112).intl;
    obj5.label = intl3.string(tmp(1112).t["60lJ0C"]);
    obj5.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      const result = GuildScheduledEventModalActionCreators.openCreateOrEditGuildEventModal(guild, {});
    };
    items1.push(closure_23(tmp(7609).ActionSheetRow, obj5));
  }
  if (stateFromStores) {
    const obj6 = { label: null, onPress: null };
    const intl4 = tmp(1112).intl;
    obj6.label = intl4.string(tmp(1112).t.ghtnss);
    obj6.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      const result = GuildRoleConnectionsModalActionCreators.openGuildRoleConnectionsModal({
        guildId: guild.id,
        onClose() {

        }
      });
    };
    items1.push(closure_23(tmp(7609).ActionSheetRow, obj6));
  }
  let tmp12 = null;
  if (0 !== items1.length) {
    const obj7 = { hasIcons: false, children: items1.map((children, index) => closure_1_23(React.Fragment, { children }, index)) };
    tmp12 = closure_23(tmp(7609).ActionSheetRow.Group, obj7);
  }
  return tmp12;
}
export function GuildActionSheetGameOrganizationActions(guild) {
  guild = guild.guild;
  const tmp3 = useCanInviteToLinkedGameOrganizationDefault(guild, "guild_action_sheet");
  let id = null;
  if (tmp3) {
    id = guild.id;
  }
  const data = guild(15084).useLinkedGameOrganization(id).data;
  let obj = guild(15084);
  items = [GameOrganizationStore];
  const items1 = [guild.id];
  const stateFromStores = guild(504).useStateFromStores(items, () => GameOrganizationStore.getDisplayNounByGuildId(guild.id), items1);
  if (tmp3) {
    const tmp7 = null != data && isGameOrganizationFullDefault(data);
    const intl = tmp4(1112).intl;
    let str = stateFromStores;
    if (stateFromStores == null) {
      str = "other";
    }
    const obj2 = { label: null, subLabel: null, disabled: null, onPress: null };
    const obj3 = { displayNoun: str };
    obj2.label = intl.formatToPlainString(_modDef2706.EnTIIr, obj3);
    let gameOrganizationFullSubLabel;
    if (tmp7) {
      gameOrganizationFullSubLabel = tmp4(11899).getGameOrganizationFullSubLabel(data, stateFromStores);
      const tmp4Result2 = tmp4(11899);
    }
    const obj4 = { hasIcons: false, children: null };
    obj2.subLabel = gameOrganizationFullSubLabel;
    obj2.disabled = tmp7;
    obj2.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(15086, dependencyMap.paths), "GameOrganizationInviteActionSheet", { guildId: guild.id, source: constants.GUILD_ACTION_SHEET });
    };
    obj4.children = closure_23(tmp4(7609).ActionSheetRow, obj2);
    return closure_23(tmp4(7609).ActionSheetRow.Group, obj4);
  } else {
    return null;
  }
  const tmp4Result = guild(504);
}
export function handleLeaveServer(guild) {
  ActionSheetActionCreatorsDefault.hideActionSheet();
  const lazyResult = noop.lazy(() => guild(paths[30])(paths[62], paths.paths));
  useAlertStore.openAlert("guild-action-sheet-leave-server", set(lazyResult, { guild }));
}
export function GuildActionSheetDirectoryActions(guild) {
  guild = guild.guild;
  const currentUser = UserStore.getCurrentUser();
  _modDef38(null != currentUser, "GuildActionSheetDirectoryActions: user cannot be undefined");
  items = [];
  items.push(closure_23(NotificationAction, { guild }));
  items.push(closure_23(ChangeIdentityOption, { guild, user: currentUser }));
  items.push(closure_23(RestrictedGuildPrivacyOption, { guild }));
  const tmp4 = closure_8(guild, currentUser);
  const messageRequestPrivacyOption = guild(15026).useMessageRequestPrivacyOption({ guild });
  if (null != messageRequestPrivacyOption) {
    items.push(messageRequestPrivacyOption);
  }
  if (tmp4) {
    let tmp5Result = null;
    if (0 !== items.length) {
      const obj2 = { hasIcons: false, children: items.map((children, index) => closure_1_23(React.Fragment, { children }, index)) };
      tmp5Result = closure_23(tmp9(7609).ActionSheetRow.Group, obj2);
    }
    return tmp5Result;
  } else {
    const features = guild.features;
    const hasItem = features.has(constants2.HUB);
    const intl = tmp9(1112).intl;
    const string = intl.string;
    let t = tmp9(1112).t;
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
          const lazyResult = noop.lazy(() => guild(paths[30])(paths[62], paths.paths));
          useAlertStore.openAlert("guild-action-sheet-leave-server", set(lazyResult, { guild }));
        }
    };
    t = items.push(closure_23(tmp9(7609).ActionSheetRow, obj3));
  }
  let obj = guild(15026);
}
export function GuildActionSheetSecondaryActions(guild) {
  guild = guild.guild;
  const currentUser = UserStore.getCurrentUser();
  const tmp2 = closure_8(guild, currentUser);
  const canReportRaid = guild(10692).useCanReportRaid(guild);
  let obj = guild(10692);
  const guildIncidentsState = guild(10691).useGuildIncidentsState(guild.id);
  items = [];
  ({ shouldShowIncidentActions, isUnderLockdown } = guildIncidentsState);
  let obj2 = guild(10691);
  const optInEnabledForGuild = guild(8982).useOptInEnabledForGuild(guild.id);
  items.push(closure_23(ChangeIdentityOption, { guild, user: currentUser }));
  items.push(closure_23(GuildThemePreferenceOption, { guild }));
  items.push(closure_23(ServerTagOption, { guild }));
  const features = guild.features;
  if (features.has(constants2.COMMUNITY)) {
    const obj4 = { label: null, value: null, onValueChange: null };
    const intl = tmp3(1112).intl;
    obj4.label = intl.string(tmp3(1112).t.FB2ZZV);
    obj4.value = !optInEnabledForGuild;
    obj4.onValueChange = function onValueChange() {
      return OptInOnboardingUtils.toggleShowAllChannels(guild.id);
    };
    items.push(closure_23(tmp3(7609).ActionSheetSwitchRow, obj4));
  }
  items.push(closure_23(HideMutedChannelsOption, { guild }));
  items.push(closure_23(RestrictedGuildPrivacyOption, { guild }));
  const obj3 = guild(8982);
  const messageRequestPrivacyOption = guild(15026).useMessageRequestPrivacyOption({ guild });
  if (null != messageRequestPrivacyOption) {
    items.push(messageRequestPrivacyOption);
  }
  if (canReportRaid) {
    const obj5 = { label: null, onPress: null };
    const intl2 = tmp3(1112).intl;
    obj5.label = intl2.string(tmp3(1112).t.cswId3);
    obj5.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      GuildAntiRaidModalActionCreators.openReportRaidModal(guild.id);
    };
    items.push(closure_23(tmp3(7609).ActionSheetRow, obj5));
  }
  if (!tmp2) {
    const obj6 = { label: null, onPress: null };
    const intl3 = tmp3(1112).intl;
    obj6.label = intl3.string(tmp3(1112).t.Aen9eh);
    obj6.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      const result = ReportModals.showReportModalForGuild(guild);
    };
    items.push(closure_23(tmp3(7609).ActionSheetRow, obj6));
  }
  if (!shouldShowIncidentActions) {
    if (tmp2) {
      let tmp8Result = null;
      if (0 !== items.length) {
        const obj7 = { hasIcons: false, children: items.map((children, index) => closure_1_23(React.Fragment, { children }, index)) };
        tmp8Result = closure_23(tmp3(7609).ActionSheetRow.Group, obj7);
      }
      return tmp8Result;
    } else {
      const features2 = guild.features;
      const hasItem = features2.has(constants2.HUB);
      const intl5 = tmp3(1112).intl;
      const string2 = intl5.string;
      let t2 = tmp3(1112).t;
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
              const lazyResult = noop.lazy(() => guild(paths[30])(paths[62], paths.paths));
              useAlertStore.openAlert("guild-action-sheet-leave-server", set(lazyResult, { guild }));
            }
      };
      t2 = items.push(closure_23(tmp3(7609).ActionSheetRow, obj8));
    }
  } else {
    const intl4 = tmp3(1112).intl;
    const string = intl4.string;
    let t = tmp3(1112).t;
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
          ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12236, dependencyMap.paths), "GuildIncidentActionsActionSheet", { guild, analyticsData: obj2 });
        }
    };
    t = items.push(closure_23(tmp3(7609).ActionSheetRow, obj9));
  }
  const tmp3Result = guild(15026);
}
export function GuildDeveloperOptionAction(guild) {
  guild = guild.guild;
  const DeveloperMode = guild(4976).DeveloperMode;
  if (DeveloperMode.useSetting()) {
    items = [];
    let obj = { label: null, onPress: null };
    const intl = tmp(1112).intl;
    obj.label = intl.string(tmp(1112).t["94lLD7"]);
    obj.onPress = function onPress() {
      ClipboardUtils.copy(guild.id);
      ToastUtils.presentIdCopied();
    };
    items.push(closure_23(tmp(7609).ActionSheetRow, obj));
    if (null != guild.icon) {
      let obj2 = { label: null, onPress: null };
      const intl2 = tmp(1112).intl;
      obj2.label = intl2.string(tmp(1112).t["7H30wR"]);
      obj2.onPress = function onPress() {
        const tmp = React6(guild, collapsedCategories, true);
        if (null != tmp) {
          ClipboardUtils.copy(tmp);
          ToastUtils.presentLinkCopied();
        }
      };
      items.push(closure_23(tmp(7609).ActionSheetRow, obj2));
    }
    if (null != guild.banner) {
      let obj3 = { label: null, onPress: null };
      const intl3 = tmp(1112).intl;
      obj3.label = intl3.string(tmp(1112).t["2FoUnk"]);
      obj3.onPress = function onPress() {
        const guildBannerURL = AvatarUtilsDefault.getGuildBannerURL({ id: guild.id, banner: guild.banner }, true);
        if (null != guildBannerURL) {
          ClipboardUtils.copy(guildBannerURL);
          ToastUtils.presentLinkCopied();
        }
        const obj2 = { id: guild.id, banner: guild.banner };
      };
      items.push(closure_23(tmp(7609).ActionSheetRow, obj3));
    }
    let obj4 = { hasIcons: false, title: null, children: null };
    const intl4 = tmp(1112).intl;
    obj4.title = intl4.string(tmp(1112).t.ObIb1Q);
    obj4.children = items.map((children, index) => closure_1_23(React.Fragment, { children }, index));
    return closure_23(tmp(7609).ActionSheetRow.Group, obj4);
  } else {
    return null;
  }
}