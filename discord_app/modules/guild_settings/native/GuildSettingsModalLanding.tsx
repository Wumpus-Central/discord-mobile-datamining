// discord_app/modules/guild_settings/native/GuildSettingsModalLanding.tsx
import util from "../../../intl/index.native.tsx";
import AvatarUtilsDefault from "../../../utils/AvatarUtils.tsx";
import _modDef2695 from "../../game_organizations/GameOrganizations.messages.js";
import PermissionUtilsAll from "../../../utils/PermissionUtils.tsx";
import AppAnalyticsUtilsDefault from "../../app_analytics/AppAnalyticsUtils.tsx";
import ToastUtils from "../../toast/native/ToastUtils.tsx";
import ClipboardListIcon from "../../../design/components/Icon/native/redesign/generated/ClipboardListIcon.tsx";
import TableRow2 from "../../../design/components/TableRow/native/TableRow.native.tsx";
import TableRowGroup from "../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import ShieldUserIcon from "../../../design/components/Icon/native/redesign/generated/ShieldUserIcon.tsx";
import GuildSettingsActionCreatorsDefault from "../GuildSettingsActionCreators.tsx";
import ReactionIcon from "../../../design/components/Icon/native/redesign/generated/ReactionIcon.tsx";
import StickerIcon from "../../../design/components/Icon/native/redesign/generated/StickerIcon.tsx";
import StampIcon from "../../../design/components/Icon/native/redesign/generated/StampIcon.tsx";
import RobotIcon from "../../../design/components/Icon/native/redesign/generated/RobotIcon.tsx";
import HammerIcon from "../../../design/components/Icon/native/redesign/generated/HammerIcon.tsx";
import SoundboardIcon from "../../../design/components/Icon/native/redesign/generated/SoundboardIcon.tsx";
import _modDef15031 from "../../../../_runtime/metro/15031__.js";
import SoundboardMobileCreationExperimentDefault from "../../soundboard/experiments/SoundboardMobileCreationExperiment.tsx";
import ModerationIcon from "../../../design/components/Icon/native/redesign/generated/ModerationIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildChannelStore from "../../../stores/GuildChannelStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import GuildSettingsModalChannelsStore from "../GuildSettingsModalChannelsStore.tsx";
import GuildSettingsStore from "../GuildSettingsStore.tsx";

require = fn;
function SettingsSection(guild) {
  guild = guild.guild;
  ({ isGuildAdmin, canManageGuild, canManageChannels, pushScreen: importDefault } = guild);
  ({ canManageWebhooks, canUnlinkChannelLobbies, categories } = guild);
  const linkedGameOrganizationExperimentEnabled = guild(20714).useLinkedGameOrganizationExperimentEnabled(
    guild.id,
    "GuildSettingsModalLanding",
  );
  const obj2 = { label: null, arrow: true, icon: null, onPress: null };
  const intl = guild(1114).intl;
  obj2.label = intl.string(guild(1114).t["/dp6yY"]);
  const obj = guild(20714);
  obj2.icon = closure_15(guild(6927).TableRow.Icon, { IconComponent: guild(6044).CircleInformationIcon });
  obj2.onPress = function onPress() {
    return importDefault(constants2.OVERVIEW);
  };
  items = [closure_15(guild(6927).TableRow, obj2, "overview")];
  const currentUser = UserStore.getCurrentUser();
  if (!canManageChannels) {
    let canManageACategoryResult = null != currentUser;
    if (canManageACategoryResult) {
      canManageACategoryResult = PermissionUtilsAll.canManageACategory(currentUser, guild, categories);
    }
    canManageChannels = canManageACategoryResult;
  }
  if (canManageChannels) {
    const obj5 = { label: null, arrow: true, icon: null, onPress: null };
    const intl2 = tmp(1114).intl;
    obj5.label = intl2.string(tmp(1114).t.OGiMXJ);
    const obj6 = { IconComponent: tmp(20715).ChannelListIcon };
    obj5.icon = closure_15(tmp(6927).TableRow.Icon, obj6);
    obj5.onPress = function onPress() {
      guild = GuildSettingsModalChannelsStore.initGuild(guild.id);
      importDefault(constants2.CHANNELS);
    };
    items.push(closure_15(tmp(6927).TableRow, obj5, "channels"));
  }
  let tmp10 = canManageGuild;
  if (!canManageGuild) {
    tmp10 = canManageWebhooks;
  }
  if (!tmp10) {
    tmp10 = canUnlinkChannelLobbies;
  }
  if (tmp10) {
    const obj7 = { label: null, arrow: true, icon: null, onPress: null };
    const intl3 = tmp(1114).intl;
    obj7.label = intl3.string(tmp(1114).t.CIsNZw);
    const obj8 = { IconComponent: tmp(19941).PuzzlePieceIcon };
    obj7.icon = closure_15(tmp(6927).TableRow.Icon, obj8);
    obj7.onPress = function onPress() {
      return importDefault(constants2.INTEGRATIONS);
    };
    items.push(closure_15(tmp(6927).TableRow, obj7, "integrations"));
  }
  let tmp12 = isGuildAdmin;
  if (isGuildAdmin) {
    tmp12 = linkedGameOrganizationExperimentEnabled;
  }
  if (tmp12) {
    const obj9 = { label: null, arrow: true, badge: "beta", icon: null, onPress: null };
    const intl4 = tmp(1114).intl;
    obj9.label = intl4.string(_modDef2695["81y3Y1"]);
    const obj10 = { IconComponent: tmp(9591).ExperimentalGameControllerLinkIcon };
    obj9.icon = closure_15(tmp(6927).TableRow.Icon, obj10);
    obj9.onPress = function onPress() {
      return importDefault(constants2.LINKED_GAME_ORGANIZATION);
    };
    items.push(closure_15(tmp(6927).TableRow, obj9, "linked-game-organization"));
  }
  const obj3 = { IconComponent: guild(6044).CircleInformationIcon };
  if (tmpResult.canUseMobileServerTagSettings(guild.id)) {
    const obj11 = { label: null, arrow: true, icon: null, onPress: null };
    const intl5 = tmp(1114).intl;
    obj11.label = intl5.string(tmp(1114).t["2QmKZ2"]);
    const obj12 = { IconComponent: tmp(8950).TagIcon };
    obj11.icon = closure_15(tmp(6927).TableRow.Icon, obj12);
    obj11.onPress = function onPress() {
      return importDefault(constants2.TAG);
    };
    items.push(closure_15(tmp(6927).TableRow, obj11, "server-tag"));
  }
  if (isGuildAdmin) {
    isGuildAdmin = tmp(20717).canSeeVanityUrlSettings(guild);
    const tmpResult2 = tmp(20717);
  }
  if (isGuildAdmin) {
    const obj13 = { label: null, arrow: true, icon: null, onPress: null };
    const intl6 = tmp(1114).intl;
    obj13.label = intl6.string(tmp(1114).t["5XZKy/"]);
    const obj14 = { IconComponent: tmp(6036).LinkIcon };
    obj13.icon = closure_15(tmp(6927).TableRow.Icon, obj14);
    obj13.onPress = function onPress() {
      return importDefault(constants2.VANITY_URL);
    };
    items.push(closure_15(tmp(6927).TableRow, obj13, "vanity"));
  }
  if (canManageGuild) {
    const obj15 = { label: null, arrow: true, icon: null, onPress: null };
    const intl7 = tmp(1114).intl;
    obj15.label = intl7.string(tmp(1114).t.KUw7Ss);
    const obj16 = { source: _modDef15031 };
    obj15.icon = closure_15(tmp(6927).TableRow.Icon, obj16);
    obj15.onPress = function onPress() {
      return importDefault(constants2.GUILD_TEMPLATES);
    };
    items.push(closure_15(tmp(6927).TableRow, obj15, "guild-template"));
  }
  let tmp4Result = null;
  if (0 !== items.length) {
    const obj17 = { title: null, hasIcons: true, children: null };
    const intl8 = tmp(1114).intl;
    obj17.title = intl8.string(tmp(1114).t["3D5yo/"]);
    obj17.children = items;
    tmp4Result = closure_15(tmp(7018).TableRowGroup, obj17);
  }
  return tmp4Result;
}
function ExpressionSection(arg0) {
  ({ canManageGuildExpressions, pushScreen: require } = arg0);
  ({ guildId, canConfigureOfficialMessages } = arg0);
  SoundboardMobileCreationExperimentDefault;
  items = [];
  if (canManageGuildExpressions) {
    const obj = { label: null, arrow: true, icon: null, onPress: null };
    const intl = util.intl;
    obj.label = intl.string(util.t.sMOuuS);
    const obj2 = { IconComponent: ReactionIcon.ReactionIcon };
    obj.icon = closure_15(TableRow2.TableRow.Icon, obj2);
    obj.onPress = function onPress() {
      return require(constants2.EMOJI);
    };
    items.push(closure_15(TableRow2.TableRow, obj, "emoji"));
    const obj3 = { label: null, arrow: true, icon: null, onPress: null };
    const intl2 = util.intl;
    obj3.label = intl2.string(util.t.R5nQkS);
    const obj4 = { IconComponent: StickerIcon.StickerIcon };
    obj3.icon = closure_15(TableRow2.TableRow.Icon, obj4);
    obj3.onPress = function onPress() {
      return require(constants2.STICKERS);
    };
    items.push(closure_15(TableRow2.TableRow, obj3, "stickers"));
    if (tmp3) {
      const obj5 = { label: null, arrow: true, badge: null, icon: null, onPress: null };
      const intl3 = util.intl;
      obj5.label = intl3.string(util.t.OWQNYr);
      obj5.badge = { type: "new", variant: "primary" };
      const obj6 = { IconComponent: SoundboardIcon.SoundboardIcon };
      obj5.icon = closure_15(TableRow2.TableRow.Icon, obj6);
      obj5.onPress = function onPress() {
        return require(constants2.SOUNDBOARD);
      };
      items.push(closure_15(TableRow2.TableRow, obj5, "soundboard"));
    }
  }
  if (canConfigureOfficialMessages) {
    const obj7 = { label: null, arrow: true, icon: null, onPress: null };
    const intl4 = util.intl;
    obj7.label = intl4.string(util.t.xHEzFh);
    const obj8 = { IconComponent: StampIcon.StampIcon };
    obj7.icon = closure_15(TableRow2.TableRow.Icon, obj8);
    obj7.onPress = function onPress() {
      return require(constants2.OFFICIAL_MESSAGES);
    };
    items.push(closure_15(TableRow2.TableRow, obj7, "official-messages"));
  }
  let tmp12 = null;
  if (0 !== items.length) {
    const obj9 = { title: null, hasIcons: true, children: null };
    const intl5 = util.intl;
    obj9.title = intl5.string(util.t.m6lkGy);
    obj9.children = items;
    tmp12 = closure_15(TableRowGroup.TableRowGroup, obj9);
  }
  return tmp12;
}
function PeopleSection(pushScreen) {
  pushScreen = pushScreen.pushScreen;
  ({ canManageGuild, canManageRoles } = pushScreen);
  const obj = { label: null, arrow: true, icon: null, onPress: null };
  const intl = pushScreen(1114).intl;
  obj.label = intl.string(pushScreen(1114).t["9Oq93m"]);
  obj.icon = closure_15(pushScreen(6927).TableRow.Icon, { IconComponent: pushScreen(6884).GroupIcon });
  obj.onPress = function onPress() {
    return pushScreen(constants2.MEMBERS);
  };
  items = [closure_15(pushScreen(6927).TableRow, obj, "members")];
  if (canManageRoles) {
    const obj3 = { label: null, arrow: true, icon: null, onPress: null };
    const intl2 = tmp2(1114).intl;
    obj3.label = intl2.string(tmp2(1114).t["LPJmL/"]);
    const obj4 = { IconComponent: tmp2(9312).ShieldUserIcon };
    obj3.icon = closure_15(tmp2(6927).TableRow.Icon, obj4);
    obj3.onPress = function onPress() {
      return pushScreen(constants2.ROLES);
    };
    items.push(closure_15(tmp2(6927).TableRow, obj3, "roles"));
  }
  if (canManageGuild) {
    const obj5 = { label: null, arrow: true, icon: null, onPress: null };
    const intl3 = tmp2(1114).intl;
    obj5.label = intl3.string(tmp2(1114).t.ngRFjZ);
    const obj6 = { IconComponent: tmp2(6036).LinkIcon };
    obj5.icon = closure_15(tmp2(6927).TableRow.Icon, obj6);
    obj5.onPress = function onPress() {
      return pushScreen(constants2.INSTANT_INVITES);
    };
    items.push(closure_15(tmp2(6927).TableRow, obj5, "invites"));
  }
  const obj7 = { title: null, hasIcons: true, children: null };
  const intl4 = tmp2(1114).intl;
  obj7.title = intl4.string(pushScreen(1114).t.bMAKMK);
  obj7.children = items;
  return closure_15(pushScreen(7018).TableRowGroup, obj7);
}
function ModerationSection(arg0) {
  ({ canManageGuild, canViewAuditLog, canManageBans, pushScreen: require } = arg0);
  items = [];
  if (canManageGuild) {
    const obj = { label: null, arrow: true, icon: null, onPress: null };
    const intl = util.intl;
    obj.label = intl.string(util.t["5tbTdV"]);
    const obj2 = { IconComponent: ModerationIcon.ModerationIcon };
    obj.icon = closure_15(TableRow2.TableRow.Icon, obj2);
    obj.onPress = function onPress() {
      return require(constants2.MODERATION);
    };
    items.push(closure_15(TableRow2.TableRow, obj, "moderation"));
    const obj3 = { label: null, arrow: true, icon: null, onPress: null };
    const intl2 = util.intl;
    obj3.label = intl2.string(util.t.uRelgx);
    const obj4 = { IconComponent: RobotIcon.RobotIcon };
    obj3.icon = closure_15(TableRow2.TableRow.Icon, obj4);
    obj3.onPress = function onPress() {
      return require(constants2.GUILD_AUTOMOD);
    };
    items.push(closure_15(TableRow2.TableRow, obj3, "automod"));
  }
  if (canViewAuditLog) {
    const obj5 = { label: null, arrow: true, icon: null, onPress: null };
    const intl3 = util.intl;
    obj5.label = intl3.string(util.t.SPWLyT);
    const obj6 = { IconComponent: ClipboardListIcon.ClipboardListIcon };
    obj5.icon = closure_15(TableRow2.TableRow.Icon, obj6);
    obj5.onPress = function onPress() {
      return require(constants2.AUDIT_LOG);
    };
    items.push(closure_15(TableRow2.TableRow, obj5, "auditlogs"));
  }
  if (!canManageBans) {
    canManageBans = canViewAuditLog;
  }
  if (canManageBans) {
    const obj7 = { label: null, arrow: true, icon: null, onPress: null };
    const intl4 = util.intl;
    obj7.label = intl4.string(util.t.ZbeITS);
    const obj8 = { IconComponent: HammerIcon.HammerIcon };
    obj7.icon = closure_15(TableRow2.TableRow.Icon, obj8);
    obj7.onPress = function onPress() {
      return require(constants2.BANS);
    };
    items.push(closure_15(TableRow2.TableRow, obj7, "bans"));
  }
  if (canManageGuild) {
    const obj9 = { label: null, arrow: true, icon: null, onPress: null };
    const intl5 = util.intl;
    obj9.label = intl5.string(util.t.Am9YHi);
    const obj10 = { IconComponent: ShieldUserIcon.ShieldUserIcon };
    obj9.icon = closure_15(TableRow2.TableRow.Icon, obj10);
    obj9.onPress = function onPress() {
      return require(constants2.SECURITY);
    };
    items.push(closure_15(TableRow2.TableRow, obj9, "security"));
  }
  let tmp18 = null;
  if (0 !== items.length) {
    const obj11 = { title: null, hasIcons: true, children: null };
    const intl6 = util.intl;
    obj11.title = intl6.string(util.t["5tbTdV"]);
    obj11.children = items;
    tmp18 = closure_15(TableRowGroup.TableRowGroup, obj11);
  }
  return tmp18;
}
function CommunitySection(pushScreen) {
  pushScreen = pushScreen.pushScreen;
  const features = pushScreen.guild.features;
  ({ canManageGuild, canViewGuildAnalytics } = pushScreen);
  let hasItem = features.has(constants.COMMUNITY);
  items = [];
  if (!canManageGuild) {
    if (hasItem) {
      hasItem = canViewGuildAnalytics;
    }
    if (hasItem) {
      const obj2 = { label: null, arrow: true, icon: null, onPress: null };
      const intl2 = pushScreen(1114).intl;
      obj2.label = intl2.string(pushScreen(1114).t["0wWfUG"]);
      const obj3 = { IconComponent: pushScreen(11298).AnalyticsIcon };
      obj2.icon = closure_15(pushScreen(6927).TableRow.Icon, obj3);
      obj2.onPress = function onPress() {
        return pushScreen(constants2.ANALYTICS);
      };
      items.push(closure_15(pushScreen(6927).TableRow, obj2, "analytics"));
    }
    let tmp9 = null;
    if (0 !== items.length) {
      const obj4 = { title: null, hasIcons: true, children: null };
      const intl3 = pushScreen(1114).intl;
      obj4.title = intl3.string(pushScreen(1114).t["1g9A/f"]);
      obj4.children = items;
      tmp9 = closure_15(pushScreen(7018).TableRowGroup, obj4);
    }
    return tmp9;
  } else {
    let TreehouseIcon = dependencyMap;
    const TableRow = pushScreen(6927).TableRow;
    const obj = { label: null, arrow: true, icon: null, onPress: null };
    const intl = pushScreen(1114).intl;
    let Icon = intl.string;
    let t = pushScreen(1114).t;
    if (hasItem) {
      obj.label = Icon(t.nRtNqn);
      Icon = tmp3(6927).TableRow.Icon;
      const obj5 = { IconComponent: null };
      TreehouseIcon = tmp3(17884).TreehouseIcon;
      obj5.IconComponent = TreehouseIcon;
      obj.icon = closure_15(Icon, obj5);
      obj.onPress = function onPress() {
        return pushScreen(constants2.COMMUNITY, {});
      };
      let tmp2Result = closure_15(TableRow, obj, "community-overview");
    } else {
      obj.label = Icon(t.ElKTeb);
      const obj6 = { IconComponent: tmp3(17884).TreehouseIcon };
      obj.icon = closure_15(tmp3(6927).TableRow.Icon, obj6);
      obj.onPress = function onPress() {
        return pushScreen(constants2.COMMUNITY_INTRO, {});
      };
      tmp2Result = closure_15(TableRow, obj, "community-intro");
    }
    t = items.push(tmp2Result);
  }
}
function GuildSettingsModalLandingInner(guild) {
  guild = guild.guild;
  const updateErrors = guild.updateErrors;
  const token = guild(5822).useToken(updateErrors(575).modules.mobile.TABLE_ROW_PADDING);
  const tmp5 = closure_18();
  let obj = guild(5822);
  const navigation = guild(1507).useNavigation();
  let obj2 = guild(1507);
  items = [GuildChannelStore];
  const stateFromStores = guild(504).useStateFromStores(items, () => {
    let id;
    if (guild != null) {
      id = guild.id;
    }
    const channels = GuildChannelStore.getChannels(id);
    let tmp4;
    if (channels != null) {
      tmp4 = channels[constants3.GUILD_CATEGORY];
    }
    return tmp4;
  });
  let obj3 = guild(504);
  let items1 = [PermissionStore];
  const stateFromStoresObject = guild(504).useStateFromStoresObject(items1, () =>
    PermissionStore.getGuildPermissionProps(guild),
  );
  const effect = noop.useEffect(() => {
    const obj2 = { settings_type: "guild", origin_pane: "t", destination_pane: constants.LANDING };
    updateErrors(dependencyMap[9]).trackWithMetadata(constants2.SETTINGS_PANE_VIEWED, obj2);
  }, []);
  const items2 = [navigation];
  const callback = noop.useCallback(() => {
    items = [...arguments];
    const first = items[0];
    state = navigation.getState();
    let name;
    if (state.routes[state.index] != null) {
      name = tmp4.name;
    }
    if (name !== first) {
      GuildSettingsActionCreatorsDefault.setSection(first);
      const navigate = navigation.navigate;
      const items1 = [];
      HermesBuiltin.arraySpread(items, 0);
      HermesBuiltin.apply(items1, navigation);
      const obj3 = { settings_type: "guild", origin_pane: constants2.LANDING, destination_pane: first };
      AppAnalyticsUtilsDefault.trackWithMetadata(constants4.SETTINGS_PANE_VIEWED, obj3);
    }
  }, items2);
  ({
    canManageGuild,
    isGuildAdmin,
    canManageRoles,
    canManageBans,
    canManageGuildExpressions,
    canManageChannels,
    canViewAuditLog,
    canManageWebhooks,
    canViewGuildAnalytics,
  } = stateFromStoresObject);
  const obj4 = guild(504);
  const obj6 = guild(20721);
  const tmp11 = guild(20721).useChannelsAllowedToUnlink(guild.id).length > 0;
  const canManageGuildRoleSubscriptions = guild(7819).useCanManageGuildRoleSubscriptions(guild);
  let result = canManageGuild;
  if (canManageGuild) {
    result = tmp(7843).isGuildOfficialMessagesEnabled(guild, "GuildSettingsModalLanding");
    const tmpResult = tmp(7843);
  }
  const items3 = [updateErrors.message];
  const layoutEffect = noop.useLayoutEffect(() => {
    if (null != updateErrors.message) {
      ToastUtils.presentError(tmp.message);
    }
  }, items3);
  const obj8 = { style: tmp5.container, contentContainerStyle: null, children: null };
  const items4 = [tmp5.containerContent, guild.contentContainerStyle];
  obj8.contentContainerStyle = items4;
  const obj9 = { style: { paddingHorizontal: token }, spacing: updateErrors(575).space.PX_24, children: null };
  const items5 = [
    closure_15(updateErrors(19977), {
      iconProps: {
        onUpload: function handleGuildIconUpload(icon) {
          GuildSettingsActionCreatorsDefault.updateIcon(guild.id, icon);
        },
        type: "guild",
        icon: guild.icon,
        name: guild.name,
        makeURL(icon) {
          let guildIconURL = icon;
          if (icon) {
            const obj2 = { id: guild.id, icon, canAnimate: true, size: 64 };
            guildIconURL = AvatarUtilsDefault.getGuildIconURL(obj2);
          }
          return guildIconURL;
        },
        disabled: !stateFromStoresObject.canManageGuild,
      },
      text: guild.name,
      textAccessibilityRole: "header",
    }),
    closure_15(SettingsSection, {
      guild,
      categories: stateFromStores,
      isGuildAdmin,
      canManageGuild,
      canManageChannels,
      canUnlinkChannelLobbies: tmp11,
      canManageWebhooks,
      pushScreen: callback,
    }),
    closure_15(ExpressionSection, {
      guildId: guild.id,
      canManageGuildExpressions,
      canConfigureOfficialMessages: result,
      pushScreen: callback,
    }),
    closure_15(PeopleSection, { canManageGuild, canManageRoles, pushScreen: callback }),
    closure_15(ModerationSection, { canManageGuild, canViewAuditLog, canManageBans, pushScreen: callback }),
    closure_15(CommunitySection, { guild, canManageGuild, canViewGuildAnalytics, pushScreen: callback }),
  ];
  let tmp17Result = canManageGuildRoleSubscriptions;
  if (canManageGuildRoleSubscriptions) {
    const obj12 = { guild, pushScreen: callback };
    tmp17Result = closure_15(tmp3(20722), obj12);
  }
  const obj13 = { children: null };
  items5[6] = tmp17Result;
  obj9.children = items5;
  obj8.children = closure_16(guild(5830).Stack, obj9);
  const items6 = [closure_15(guild(8325).Form, obj8), closure_15(guild(7480).NavScrim, {})];
  obj13.children = items6;
  return closure_16(closure_17, obj13);
}
const Constants = fn(1071);
({
  GuildFeatures: closure_11,
  GuildSettingsSections: closure_12,
  ChannelTypes: map1,
  AnalyticEvents: closure_14,
} = Constants);
const jsxProd = fn(21);
({ jsx: closure_15, jsxs: closure_16, Fragment: closure_17 } = jsxProd);
const createStyles = fn(5310);
let closure_18 = createStyles.createStyles({ container: { flex: 1 }, containerContent: { paddingTop: 16 } });
const size = fn(2);
let result = size.fileFinishedImporting("modules/guild_settings/native/GuildSettingsModalLanding.tsx");

export default function GuildSettingsModalLanding(guildId) {
  guildId = guildId.guildId;
  items = [GuildStore];
  const stateFromStores = guildId(504).useStateFromStores(items, () => GuildStore.getGuild(guildId));
  guildId(504);
  [][0] = GuildSettingsStore;
  let tmp4 = null;
  if (null != stateFromStores) {
    const obj2 = { guild: stateFromStores, contentContainerStyle: guildId.contentContainerStyle, updateErrors: tmp3 };
    tmp4 = closure_15(GuildSettingsModalLandingInner, obj2);
  }
  return tmp4;
}
