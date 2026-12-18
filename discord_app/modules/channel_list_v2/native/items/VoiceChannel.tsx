// discord_app/modules/channel_list_v2/native/items/VoiceChannel.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import getChannelA11yLabelDefault from "../../../channel/getChannelA11yLabel.tsx";
import openChannelLongPressActionSheet from "../../../channel/native/openChannelLongPressActionSheet.tsx";
import useEmbeddedAppsForChannelDefault from "../../../activities/useEmbeddedAppsForChannel.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import CollapsedVoiceChannelStore from "../../../../stores/CollapsedVoiceChannelStore.tsx";
import PermissionStore from "../../../../stores/PermissionStore.tsx";
import ReadStateStore from "../../../../stores/ReadStateStore.tsx";
import UserGuildSettingsStore from "../../../../stores/UserGuildSettingsStore.tsx";
import SortedVoiceStateStore from "../../../../stores/views/SortedVoiceStateStore.tsx";

require = fn;
let closure_19 = async function _handleVoiceChannelPress(arg0) {
  let guildId = arg0;
  c2 = 0;
  c3 = 0;
  return (async (arg0) => {
    closure_129_0 = guildId;
    guildId = guildId.getGuildId();
    closure_129_1 = guildId;
    if (null != guildId) {
      if (obj4.shouldShowMembershipVerificationGate(guildId)) {
        c2 = 1;
        c3 = 1;
        return { value: require("asyncRequireImpl")(paths[13], paths.paths), done: false };
      }
      obj4 = require("useShowMemberVerificationGate");
    }
    await require("asyncRequireImpl")(paths[15], paths.paths);
    value.openGuildVoiceModal(closure_129_0, "Channel List");
    await "JSON";
    return value.openMemberVerificationModal(closure_129_1);
  })();
};
const View = fn(17).View;
const NO_VOICE_STATES = fn(5524).NO_VOICE_STATES;
const RedesignChannelListConstants = fn(5892);
({ CHANNEL_SUBTITLE_TEXT_VARIANT: closure_12, CHANNEL_MARGIN_VERTICAL } = RedesignChannelListConstants);
const Constants = fn(1071);
({ AnalyticEvents: map1, Permissions: closure_14 } = Constants);
const jsxProd = fn(21);
({ Fragment: closure_15, jsxs: closure_16, jsx: closure_17 } = jsxProd);
let obj = {
  channelInfo: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, maxHeight: 1 },
  voiceStates: { marginLeft: 36, marginTop: -4, marginBottom: 2 },
  voiceStatesCollapsed: { marginLeft: 16 },
  container: null,
};
let obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, maxHeight: 1 };
obj.container = { marginVertical: CHANNEL_MARGIN_VERTICAL, marginHorizontal: 8, borderRadius: nativeDefault.radii.md };
let closure_20 = noop.memo(function VoiceChannel(channel) {
  channel = channel.channel;
  ({ selected, collapsed, subtitle, embeddedActivitiesCount: importDefault } = channel);
  let ensureSyncedChannelVoiceStates;
  noop = undefined;
  let gameMentionsAsPlainText;
  ({ locked, voiceStates } = channel);
  obj = channel(ensureSyncedChannelVoiceStates[16]);
  const activeEvent = obj.useActiveEvent(channel.id);
  const startTime = channel(ensureSyncedChannelVoiceStates[17]).useStartTime(channel);
  const obj2 = channel(ensureSyncedChannelVoiceStates[17]);
  ensureSyncedChannelVoiceStates = channel(ensureSyncedChannelVoiceStates[18]).useEnsureSyncedChannelVoiceStates(
    channel.id,
    voiceStates,
  );
  let obj3 = channel(ensureSyncedChannelVoiceStates[18]);
  const isConnectedToVoiceChannel = channel(ensureSyncedChannelVoiceStates[19]).useIsConnectedToVoiceChannel(channel);
  const obj4 = channel(ensureSyncedChannelVoiceStates[19]);
  items = [ReadStateStore, UserGuildSettingsStore];
  const items1 = [channel];
  const stateFromStoresObject = channel(ensureSyncedChannelVoiceStates[20]).useStateFromStoresObject(
    items,
    () => ({
      hasUnread: ReadStateStore.hasUnread(channel.id),
      mentionCount: ReadStateStore.getMentionCount(channel.id),
      resolvedUnreadSetting: UserGuildSettingsStore.resolveUnreadSetting(channel),
    }),
    items1,
  );
  let hasUnread = stateFromStoresObject.hasUnread;
  ({ mentionCount: c4, resolvedUnreadSetting } = stateFromStoresObject);
  const obj5 = channel(ensureSyncedChannelVoiceStates[20]);
  const channelSubtitleData = channel(ensureSyncedChannelVoiceStates[21]).getChannelSubtitleData(subtitle);
  let type;
  if (subtitle != null) {
    type = subtitle.type;
  }
  let text = null;
  if ("voice" === type) {
    text = null;
    if (subtitle.text.length > 0) {
      text = subtitle.text;
    }
  }
  const obj6 = channel(ensureSyncedChannelVoiceStates[21]);
  gameMentionsAsPlainText = channel(ensureSyncedChannelVoiceStates[22]).useGameMentionsAsPlainText(text);
  const tmpResult = channel(ensureSyncedChannelVoiceStates[22]);
  const inlineCustomEmojiLayout = channel(ensureSyncedChannelVoiceStates[23]).useInlineCustomEmojiLayout(textVariant);
  let tmp13 = null;
  if (null != gameMentionsAsPlainText) {
    const obj7 = { children: null };
    const items2 = [tmp(tmp2[23]).INLINE_CUSTOM_EMOJI_LINE_ANCHOR];
    const obj8 = { channelId: channel.id, linkVariant: textVariant, textVariant };
    const merged = Object.assign(inlineCustomEmojiLayout);
    items2[1] = require("MarkupUtils").parseVoiceChannelStatus(gameMentionsAsPlainText, true, obj8);
    obj7.children = items2;
    tmp13 = closure_16(closure_15, obj7);
    const obj10 = require("MarkupUtils");
  }
  const tmpResult4 = channel(ensureSyncedChannelVoiceStates[23]);
  const items3 = [, ,];
  ({ id: arr5[0], guild_id: arr5[1] } = channel);
  items3[2] = gameMentionsAsPlainText;
  const accessibilityLabelOrCheapFallbackUnsafe = channel(
    ensureSyncedChannelVoiceStates[25],
  ).getAccessibilityLabelOrCheapFallbackUnsafe({
    expensive() {
      return getChannelA11yLabelDefault({
        channel,
        unread: hasUnread,
        mentionCount,
        voiceStates: ensureSyncedChannelVoiceStates,
        embeddedActivitiesCount,
      });
    },
    cheap: channel.name,
  });
  const effect = noop.useEffect(() => {
    if (null !== gameMentionsAsPlainText) {
      ({ guild_id: obj2.guild_id, id: obj2.channel_id } = channel);
      AnalyticsUtilsDefault.track(constants.VOICE_CHANNEL_TOPIC_VIEWED, { guild_id: null, channel_id: null });
      const obj3 = { guild_id: null, channel_id: null };
    }
  }, items3);
  if (tmp13 == null) {
    let subtitle1;
    if (channelSubtitleData != null) {
      subtitle1 = channelSubtitleData.subtitle;
    }
    tmp13 = subtitle1;
  }
  const obj9 = {
    expensive() {
      return getChannelA11yLabelDefault({
        channel,
        unread: hasUnread,
        mentionCount,
        voiceStates: ensureSyncedChannelVoiceStates,
        embeddedActivitiesCount,
      });
    },
    cheap: channel.name,
  };
  const tmpResult5 = channel(ensureSyncedChannelVoiceStates[25]);
  const obj11 = {
    onPress() {
      return (function handleVoiceChannelPress() {
        const self = this;
        const apply = closure_1_19.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(channel);
    },
    onLongPress() {
      const result = openChannelLongPressActionSheet.openChannelLongPressActionSheet(channel.id);
    },
    style: obj.container,
    accessible: true,
    accessibilityRole: "button",
    accessibilityLabel: accessibilityLabelOrCheapFallbackUnsafe,
    accessibilityHint: null,
    channel: null,
    selected: null,
    locked: null,
    unread: null,
    resolvedUnreadSetting: null,
    subtitle: null,
    isChannelLive: null,
    channelInfo: null,
    children: null,
  };
  const tmp25 = closure_17(require("ChannelInfo"), {
    channel,
    isChannelSelected: selected,
    isChannelCollapsed: collapsed,
    voiceStates: ensureSyncedChannelVoiceStates,
    enableConnectedUserLimit: true,
    enableActivities: true,
  });
  const intl = tmp(tmp2[31]).intl;
  obj11.accessibilityHint = intl.string(channel(ensureSyncedChannelVoiceStates[31]).t["9C444m"]);
  obj11.channel = channel;
  obj11.selected = selected;
  obj11.locked = locked;
  if (hasUnread) {
    hasUnread = isConnectedToVoiceChannel;
  }
  obj11.unread = hasUnread;
  obj11.resolvedUnreadSetting = resolvedUnreadSetting;
  obj11.subtitle = tmp13;
  obj11.isChannelLive = null != activeEvent || null != startTime;
  obj11.channelInfo = tmp25;
  let tmp23Result = null;
  if (0 !== ensureSyncedChannelVoiceStates.length) {
    if (collapsed) {
      const obj12 = { channels: null, selectedChannelId: null, selectedVoiceChannelId: null, voiceStates: null };
      const items4 = [channel];
      obj12.channels = items4;
      const obj13 = {};
      obj13[channel.id] = ensureSyncedChannelVoiceStates;
      obj12.voiceStates = obj13;
      const obj14 = { style: tmp27.voiceStatesCollapsed, children: null };
      const summarizedVoiceUsers = tmp(tmp2[32]).computeSummarizedVoiceUsers(obj12);
      const obj15 = { users: summarizedVoiceUsers, max: 8, guildId: channel.guild_id, renderIcon: false };
      obj14.children = closure_17(require("VoiceUserSummary"), obj15);
      tmp23Result = closure_17(gameMentionsAsPlainText, obj14);
      const tmpResult6 = tmp(tmp2[32]);
    } else {
      const obj16 = { style: tmp27.voiceStates, children: null };
      const obj17 = { channel, collapsed, voiceStates: ensureSyncedChannelVoiceStates };
      obj16.children = closure_17(require("VoiceUsers"), obj17);
      tmp23Result = closure_17(gameMentionsAsPlainText, obj16);
    }
  }
  obj11.children = tmp23Result;
  return closure_17(require("ChannelItem"), obj11);
});
let obj3 = { marginVertical: CHANNEL_MARGIN_VERTICAL, marginHorizontal: 8, borderRadius: nativeDefault.radii.md };
const size = fn(2);
let result = size.fileFinishedImporting("modules/channel_list_v2/native/items/VoiceChannel.tsx");

export default noop.memo(function ConnectedVoiceChannel(channel) {
  channel = channel.channel;
  ({ selected, subtitle } = channel);
  items = [SortedVoiceStateStore];
  const items1 = [channel.guild_id];
  const stateFromStores = channel(504).useStateFromStores(
    items,
    () => SortedVoiceStateStore.getVoiceStates(channel.guild_id),
    items1,
  );
  const arr3 = useEmbeddedAppsForChannelDefault(channel);
  obj = channel(504);
  const items2 = [PermissionStore, CollapsedVoiceChannelStore];
  const stateFromStoresObject = channel(504).useStateFromStoresObject(items2, () => ({
    locked: !PermissionStore.can(constants2.CONNECT, channel),
    bypassLimit: PermissionStore.can(constants2.MOVE_MEMBERS, channel),
    collapsed: CollapsedVoiceChannelStore.isCollapsed(channel.id),
  }));
  const obj3 = {
    channel,
    embeddedActivitiesCount: null,
    collapsed: null,
    voiceStates: null,
    selected: null,
    locked: null,
    bypassLimit: null,
    subtitle: null,
  };
  let num;
  ({ locked, bypassLimit, collapsed } = stateFromStoresObject);
  if (arr3 != null) {
    num = arr3.length;
  }
  if (num == null) {
    num = 0;
  }
  obj3.embeddedActivitiesCount = num;
  obj3.collapsed = collapsed;
  let tmp5 = stateFromStores[channel.id];
  if (tmp5 == null) {
    tmp5 = NO_VOICE_STATES;
  }
  obj3.voiceStates = tmp5;
  obj3.selected = selected;
  obj3.locked = locked;
  obj3.bypassLimit = bypassLimit;
  obj3.subtitle = subtitle;
  return closure_17(closure_20, obj3);
});
export const VOICE_USERS_MARGIN_TOP = -4;
export const VOICE_USERS_MARGIN_BOTTOM = 2;
