// discord_app/modules/messages/native/Messages.tsx
import applyDefault from "../../../../_runtime/00012_apply.js";
import discord_common_shallowEqual from "../../../../discord_common/js/packages/shallow-equal/shallowEqual.tsx";
import GlobalUtils from "../../../utils/GlobalUtils.tsx";
import ApplicationActionCreatorsDefault from "../../applications/ApplicationActionCreators.tsx";
import messages_MessagesUtils from "MessagesUtils.tsx";
import DimensionActionCreatorsDefault from "../../../actions/DimensionActionCreators.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import EmbeddedActivitiesStore from "../../activities/EmbeddedActivitiesStore.tsx";
import ApplicationAssetsStore from "../../applications/ApplicationAssetsStore.tsx";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import BuildOverrideStore from "../../build_overrides/BuildOverrideStore.tsx";
import CacheStore from "../../cache/CacheStore.tsx";
import ChannelRTCStore from "../../calls/ChannelRTCStore.tsx";
import VoiceChannelStartTimeStore from "../../channel/VoiceChannelStartTimeStore.tsx";
import EmojiStore from "../../emojis/EmojiStore.tsx";
import ExperimentStore from "../../experiments/ExperimentStore.tsx";
import ExplicitMediaStore from "../../explicit_media_redaction/ExplicitMediaStore.tsx";
import GameOrganizationInviteStore from "../../game_organization_invites/GameOrganizationInviteStore.tsx";
import GameOrganizationApplicationConfigStore from "../../game_organizations/GameOrganizationApplicationConfigStore.tsx";
import ApplicationDirectoryApplicationsStore from "../../global_discovery_apps/stores/ApplicationDirectoryApplicationsStore.tsx";
import BasicGuildStore from "../../guild/BasicGuildStore.tsx";
import GuildAutomodMessageStore from "../../guild_automod/GuildAutomodMessageStore.tsx";
import GuildScheduledEventStore from "../../guild_scheduled_events/GuildScheduledEventStore.tsx";
import GuildTemplateStore from "../../guild_templates/GuildTemplateStore.tsx";
import LocalInteractionComponentStateStore from "../../interaction_components/LocalInteractionComponentStateStore.tsx";
import InteractionStore from "../../interactions/InteractionStore.tsx";
import MediaPostEmbedStore from "../../media_channel/MediaPostEmbedStore.tsx";
import MediaPostSharePromptStore from "../../media_channel/MediaPostSharePromptStore.tsx";
import AuthorizedAppsStore from "../../oauth2/AuthorizedAppsStore.tsx";
import FamilyCenterPendingConnectionStore from "../../parent_tools/FamilyCenterPendingConnectionStore.tsx";
import ReferralTrialStore from "../../premium/ReferralTrialStore.tsx";
import PushFeedbackStore from "../../push_feedback/PushFeedbackStore.tsx";
import PendingReplyStore from "../../replies/PendingReplyStore.tsx";
import ReferencedMessageStore from "../../replies/ReferencedMessageStore.tsx";
import SummaryStore from "../../summaries/SummaryStore.tsx";
import JoinedThreadsStore from "../../threads/JoinedThreadsStore.tsx";
import ThreadMessageStore from "../../threads/ThreadMessageStore.tsx";
import LocaleStore from "../../user_settings/LocaleStore.tsx";
import ThemeStore from "../../user_settings/ThemeStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import EditMessageStore from "../../../stores/EditMessageStore.tsx";
import GiftCodeStore from "../../../stores/GiftCodeStore.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import GuildVerificationStore from "../../../stores/GuildVerificationStore.tsx";
import InviteStore from "../../../stores/InviteStore.tsx";
import MessageStore from "../../../stores/MessageStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import PresenceStore from "../../../stores/PresenceStore.tsx";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";
import ReadStateStore from "../../../stores/ReadStateStore.tsx";
import SessionsStore from "../../../stores/SessionsStore.tsx";
import UploadStore from "../../../stores/UploadStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import VoiceStateStore from "../../../stores/VoiceStateStore.tsx";
import SKUStore from "../../../stores/game_store/SKUStore.tsx";
import ActivityLauncherStore from "../../../stores/views/ActivityLauncherStore.tsx";
import SortedVoiceStateStore from "../../../stores/views/SortedVoiceStateStore.tsx";

require = fn;
class MessagesConnected {
  constructor(arg0) {
    merged = Object.assign(global, Object.assign({ ref: 0 }));
    channel = undefined;
    closure_1 = undefined;
    id = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    closure_6 = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    closure_10 = undefined;
    channel = merged.channel;
    tmp2 = channel;
    tmp3 = id;
    obj = channel(id[60]);
    items = [];
    items[0] = closure_48;
    items1 = [];
    items1[0] = channel.id;
    stateFromStores = obj.useStateFromStores(items, () => MessageStore.getMessages(channel.id), items1);
    closure_1 = stateFromStores;
    id = channel.id;
    guildId = channel.getGuildId();
    closure_3 = guildId;
    obj2 = channel(id[60]);
    items2 = [];
    items2[0] = closure_45;
    tmp5 = closure_45;
    stateFromStores1 = obj2.useStateFromStores(items2, () => GuildStore.getGuild(guildId));
    closure_4 = stateFromStores1;
    systemChannelFlags = undefined;
    if (stateFromStores1 != null) {
      systemChannelFlags = stateFromStores1.systemChannelFlags;
    }
    tmp2Result = tmp2(tmp3[60]);
    items3 = [];
    items3[0] = closure_40;
    stateFromStores2 = tmp2Result.useStateFromStores(items3, () => id.getId(), []);
    closure_5 = stateFromStores2;
    InlineAttachmentMedia = tmp2(tmp3[65]).InlineAttachmentMedia;
    setting = InlineAttachmentMedia.useSetting();
    InlineEmbedMedia = tmp2(tmp3[65]).InlineEmbedMedia;
    setting1 = InlineEmbedMedia.useSetting();
    RenderEmbeds = tmp2(tmp3[65]).RenderEmbeds;
    setting2 = RenderEmbeds.useSetting();
    RenderReactions = tmp2(tmp3[65]).RenderReactions;
    setting3 = RenderReactions.useSetting();
    DeveloperMode = tmp2(tmp3[65]).DeveloperMode;
    setting4 = DeveloperMode.useSetting();
    AnimateEmoji = tmp2(tmp3[65]).AnimateEmoji;
    setting5 = AnimateEmoji.useSetting();
    AnimateStickers = tmp2(tmp3[65]).AnimateStickers;
    setting6 = AnimateStickers.useSetting();
    GifAutoPlay = tmp2(tmp3[65]).GifAutoPlay;
    setting7 = GifAutoPlay.useSetting();
    TimestampHourCycle = tmp2(tmp3[65]).TimestampHourCycle;
    setting8 = TimestampHourCycle.useSetting();
    tmp2Result1 = tmp2(tmp3[60]);
    items4 = [];
    items4[0] = closure_39;
    stateFromStores3 = tmp2Result1.useStateFromStores(items4, () => theme.theme, []);
    tmp2Result2 = tmp2(tmp3[66]);
    closure_129_0 = stateFromStores;
    closure_129_1 = undefined;
    obj6 = closure_4;
    items5 = [];
    items5[0] = stateFromStores;
    isMessageSwipeActionsEnabled = tmp2Result2.useIsMessageSwipeActionsEnabled();
    memo = closure_4.useMemo(() => {
      const obj = {};
      const item = channel.forEach((author) => {
        if (tmp) {
          obj[author.author.id] = null;
        }
        tmp = null != author.author && null != author.activity;
      });
      return obj;
    }, items5);
    closure_129_1 = memo;
    tmp2Result3 = tmp2(tmp3[60]);
    items6 = [];
    items6[0] = closure_50;
    items7 = [];
    items7[0] = memo;
    tmp21 = closure_50;
    linkedLobby = channel.linkedLobby;
    application_id = undefined;
    stateFromStoresObject = tmp2Result3.useStateFromStoresObject(
      items6,
      () => applyDefault.mapValues(stateFromStores, (arg0, arg1) => primaryActivity.getPrimaryActivity(arg1)),
      items7,
    );
    if (linkedLobby != null) {
      application_id = linkedLobby.application_id;
    }
    closure_130_0 = stateFromStores;
    closure_130_1 = application_id;
    items8 = [,];
    items8[0] = stateFromStores;
    items8[1] = application_id;
    memo1 = obj6.useMemo(() => {
      set = new Set();
      const item = channel.forEach((applicationId) => {
        if (tmp) {
          set.add(applicationId.applicationId);
        }
        tmp = null != applicationId.applicationId && null == applicationId.application;
      });
      if (null != stateFromStores) {
        set.add(tmp2);
      }
      return Array.from(set);
    }, items8);
    closure_130_2 = memo1;
    closure_130_3 = obj6.useRef([]);
    items9 = [];
    items9[0] = memo1;
    effect = obj6.useEffect(() => {
      if (!obj.areArraysShallowEqual(id, guildId.current)) {
        const obj2 = ApplicationActionCreatorsDefault;
        const found = applyDefault(id).filter(GlobalUtils.isNotNullish);
        const arr = applyDefault(id);
        const applications = obj2.fetchApplications(found.uniq().value(), false);
        guildId.current = id;
        const iter = found.uniq();
      }
      obj = discord_common_shallowEqual;
    }, items9);
    tmp26 = closure_1;
    tmp27 = closure_3;
    tmp28 = closure_3(closure_1(tmp3[67])(stateFromStores, channel), 2);
    [tmp29, r10132] = tmp28;
    tmp2Result4 = tmp2(tmp3[60]);
    items10 = [];
    items10[0] = closure_47;
    tmp30 = closure_47;
    stateFromStores4 = tmp2Result4.useStateFromStores(items10, () => InviteStore.getInvites(), []);
    tmp2Result5 = tmp2(tmp3[68]);
    fetchVoiceChannelInviteStartTimes = tmp2Result5.useFetchVoiceChannelInviteStartTimes(stateFromStores4);
    tmp2Result6 = tmp2(tmp3[60]);
    items11 = [];
    items11[0] = closure_18;
    stateFromStoresObject1 = tmp2Result6.useStateFromStoresObject(
      items11,
      () => ({
        appDirectoryEmbedApplications: ApplicationDirectoryApplicationsStore.getApplications(),
        invalidAppDirectoryEmbedApplicationIds: ApplicationDirectoryApplicationsStore.getInvalidApplicationIds(),
        appDirectoryEmbedApplicationFetchStates: ApplicationDirectoryApplicationsStore.getApplicationFetchStates(),
      }),
      [],
    );
    ({
      appDirectoryEmbedApplications,
      invalidAppDirectoryEmbedApplicationIds,
      appDirectoryEmbedApplicationFetchStates,
    } = stateFromStoresObject1);
    tmp2Result7 = tmp2(tmp3[60]);
    items12 = [];
    items12[0] = closure_8;
    stateFromStoresArray = tmp2Result7.useStateFromStoresArray(items12, () =>
      channelSummariesExperiment.getFetchingOrFailedFetchingIds(),
    );
    tmp2Result8 = tmp2(tmp3[60]);
    items13 = [];
    items13[0] = closure_7;
    stateFromStoresArray1 = tmp2Result8.useStateFromStoresArray(items13, () => closure_7.getFetchingIds());
    tmp2Result9 = tmp2(tmp3[60]);
    items14 = [];
    items14[0] = closure_57;
    stateFromStoresArray2 = tmp2Result9.useStateFromStoresArray(items14, () => fetchingSkuIds.getFetchingSkuIds());
    tmp2Result10 = tmp2(tmp3[60]);
    items15 = [];
    items15[0] = closure_6;
    items16 = [];
    items16[0] = id;
    stateFromStoresArray3 = tmp2Result10.useStateFromStoresArray(
      items15,
      () => {
        const embeddedActivitiesForChannel = EmbeddedActivitiesStore.getEmbeddedActivitiesForChannel(id);
        const mapped = embeddedActivitiesForChannel.map((launchId) => launchId.launchId);
        return mapped.filter(GlobalUtils.isNotNullish);
      },
      items16,
    );
    tmp2Result11 = tmp2(tmp3[60]);
    items17 = [,];
    items17[0] = closure_6;
    items17[1] = tmp21;
    stateFromStoresArray4 = tmp2Result11.useStateFromStoresArray(items17, () => {
      items = [];
      const embeddedActivitiesForChannel = EmbeddedActivitiesStore.getEmbeddedActivitiesForChannel(id);
      function _loop(iter) {
        const userIds = iter.userIds;
        iter = userIds.values();
        value = iter.next().value;
        let findActivityResult;
        if (null != value) {
          findActivityResult = PresenceStore.findActivity(
            value,
            (application_id) => application_id.application_id === iter.applicationId,
          );
        }
        let details;
        if (findActivityResult != null) {
          details = findActivityResult.details;
        }
        if (null != details) {
          const _HermesInternal = HermesInternal;
          items.push("" + iter.launchId + ":" + findActivityResult.details);
        }
      }
      let iter = embeddedActivitiesForChannel[Symbol.iterator]();
      while (iter !== undefined) {
        let _loopResult = _loop(iter.next());
        continue;
      }
      return items;
    });
    tmp2Result12 = tmp2(tmp3[60]);
    items18 = [];
    items18[0] = closure_6;
    stateFromStoresArray5 = tmp2Result12.useStateFromStoresArray(items18, () => {
      set = new Set();
      const embeddedActivitiesByChannel = stateFromStores8.getEmbeddedActivitiesByChannel();
      let item = embeddedActivitiesByChannel.forEach((arr, index) => {
        closure_0 = index;
        let item = arr.forEach((userIds) => {
          userIds = userIds.userIds;
          const item = userIds.forEach((item) => {
            set.add("" + closure_1_0 + ":" + item);
          });
        });
      });
      return Array.from(set);
    });
    tmp2Result13 = tmp2(tmp3[60]);
    items19 = [];
    items19[0] = closure_6;
    stateFromStoresArray6 = tmp2Result13.useStateFromStoresArray(items19, () => {
      const launchStates = stateFromStores8.getLaunchStates();
      items = [];
      while (tmp2 !== undefined) {
        let tmp5 = guildId(tmp3, 2);
        [r10016, tmp6] = tmp5;
        let isLaunching = tmp6.isLaunching;
        if (isLaunching) {
          isLaunching = null != tmp6.componentId;
        }
        if (isLaunching) {
          isLaunching = tmp6.componentId.length > 0;
        }
        if (isLaunching) {
          let arr = items.push(tmp6.componentId);
        }
        continue;
      }
      return items;
    });
    tmp2Result14 = tmp2(tmp3[60]);
    items20 = [];
    items20[0] = closure_25;
    stateFromStores5 = tmp2Result14.useStateFromStores(items20, () => mediaPostEmbeds.getMediaPostEmbeds());
    tmp2Result15 = tmp2(tmp3[60]);
    items21 = [];
    items21[0] = closure_22;
    stateFromStores6 = tmp2Result15.useStateFromStores(items21, () => guildTemplates.getGuildTemplates(), []);
    tmp2Result16 = tmp2(tmp3[60]);
    items22 = [];
    items22[0] = closure_17;
    stateFromStores7 = tmp2Result16.useStateFromStores(items22, () => configs.getConfigs());
    tmp2Result17 = tmp2(tmp3[60]);
    items23 = [];
    items23[0] = closure_16;
    stateFromStores8 = tmp2Result17.useStateFromStores(items23, () => GameOrganizationInviteStore.getInvites(), []);
    closure_6 = stateFromStores8;
    tmp2Result18 = tmp2(tmp3[60]);
    items24 = [];
    items24[0] = closure_16;
    stateFromStores9 = tmp2Result18.useStateFromStores(
      items24,
      () => GameOrganizationInviteStore.getPendingJoinFlowCodes(),
      [],
    );
    tmp2Result19 = tmp2(tmp3[60]);
    items25 = [];
    items25[0] = tmp5;
    items26 = [];
    items26[0] = stateFromStores8;
    stateFromStoresArray7 = tmp2Result19.useStateFromStoresArray(
      items25,
      () => {
        items = [];
        const values = stateFromStores8.values();
        const iter = values[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp3 = nextResult;
          let tmp5 = nextResult.state === constants2.RESOLVED;
          if (tmp5) {
            tmp5 = null != GuildStore.getGuild(tmp3.guildId);
          }
          if (tmp5) {
            let arr = items.push(tmp3.guildId);
          }
          continue;
        }
        return items;
      },
      items26,
    );
    tmp47 = closure_1(tmp3[69])(stateFromStores, guildId, id);
    tmp2Result20 = tmp2(tmp3[60]);
    items27 = [];
    items27[0] = closure_9;
    stateFromStores10 = tmp2Result20.useStateFromStores(items27, () => items73.getBuildOverrides(), []);
    tmp2Result21 = tmp2(tmp3[70]);
    codedLinksExperimentEmbeds = tmp2Result21.useCodedLinksExperimentEmbeds();
    tmp2Result22 = tmp2(tmp3[71]);
    quests1 = tmp2Result22.useQuests({ fetchPolicy: "cache-or-network", callerSource: "messages_native" });
    ({ quests, isFetchingCurrentQuests } = quests1);
    found = stateFromStores.filter((type) => type.type === constants.PREMIUM_REFERRAL);
    mapped = found.map((referralTrialOfferId) => referralTrialOfferId.referralTrialOfferId);
    closure_7 = mapped.filter(tmp2(tmp3[64]).isNotNullish);
    tmp2Result23 = tmp2(tmp3[60]);
    items28 = [];
    items28[0] = closure_31;
    stateFromStoresArray8 = tmp2Result23.useStateFromStoresArray(items28, () => {
      const mapped = closure_7.map((item) => {
        relevantUserTrialOffer = relevantUserTrialOffer.getRelevantUserTrialOffer(item);
        id = undefined;
        if (relevantUserTrialOffer != null) {
          id = relevantUserTrialOffer.id;
        }
        return id;
      });
      return mapped.filter(GlobalUtils.isNotNullish);
    });
    tmp2Result24 = tmp2(tmp3[72]);
    trialOffer = tmp2Result24.useTrialOffer(closure_66);
    tmp2Result25 = tmp2(tmp3[60]);
    tmp53 = closure_55;
    items29 = [];
    items29[0] = closure_55;
    stateFromStores11 = tmp2Result25.useStateFromStores(items29, () =>
      stateFromStores(id[73]).isPremiumExactly(authStore2.getCurrentUser(), TIER_2.TIER_2),
    );
    tmp2Result26 = tmp2(tmp3[60]);
    items30 = [];
    items30[0] = closure_42;
    items31 = [];
    items31[0] = id;
    stateFromStores12 = tmp2Result26.useStateFromStores(
      items30,
      () => EditMessageStore.getEditingMessageId(id),
      items31,
    );
    tmp2Result27 = tmp2(tmp3[60]);
    items32 = [];
    items32[0] = closure_33;
    items33 = [];
    items33[0] = id;
    stateFromStores13 = tmp2Result27.useStateFromStores(
      items32,
      () => {
        const pendingReply = PendingReplyStore.getPendingReply(id);
        id = undefined;
        if (pendingReply != null) {
          id = pendingReply.message.id;
        }
        return id;
      },
      items33,
    );
    tmp2Result28 = tmp2(tmp3[60]);
    items34 = [];
    items34[0] = closure_52;
    items35 = [];
    items35[0] = id;
    stateFromStores14 = tmp2Result28.useStateFromStores(
      items34,
      () => ReadStateStore.getOldestUnreadMessageId(id),
      items35,
    );
    tmp2Result29 = tmp2(tmp3[60]);
    items36 = [];
    items36[0] = closure_46;
    items37 = [];
    items37[0] = guildId;
    stateFromStores15 = tmp2Result29.useStateFromStores(
      items36,
      () => {
        let canChatInGuildResult = null != guildId;
        if (canChatInGuildResult) {
          canChatInGuildResult = GuildVerificationStore.canChatInGuild(tmp);
        }
        return canChatInGuildResult;
      },
      items37,
    );
    tmp2Result30 = tmp2(tmp3[60]);
    items38 = [];
    items38[0] = closure_49;
    items39 = [];
    items39[0] = channel;
    tmp59 = closure_49;
    stateFromStores16 = tmp2Result30.useStateFromStores(
      items38,
      () => PermissionStore.can(constants2.SEND_MESSAGES, channel),
      items39,
    );
    tmp61 = closure_1(tmp3[74])(id);
    tmp2Result31 = tmp2(tmp3[60]);
    items40 = [];
    items40[0] = closure_56;
    items41 = [];
    items41[0] = stateFromStores2;
    tmp62 = closure_56;
    stateFromStores17 = tmp2Result31.useStateFromStores(
      items40,
      () => VoiceStateStore.getUserVoiceChannelId(closure_2_62, stateFromStores2),
      items41,
    );
    tmp2Result32 = tmp2(tmp3[60]);
    items42 = [];
    items42[0] = closure_51;
    stateFromStores18 = tmp2Result32.useStateFromStores(items42, () => channelId.getChannelId(), []);
    tmp2Result33 = tmp2(tmp3[60]);
    items43 = [];
    items43[0] = closure_34;
    items44 = [];
    items44[0] = channel;
    stateFromStores19 = tmp2Result33.useStateFromStores(
      items43,
      () => {
        const THREADS = constants.THREADS;
        let message = null;
        if (THREADS.has(channel.type)) {
          message = null;
          if (null != channel.parent_id) {
            const obj = { channel_id: null, message_id: null, guild_id: null };
            ({ parent_id: obj.channel_id, id: obj.message_id, guild_id: obj.guild_id } = channel);
            message = ReferencedMessageStore.getMessageByReference(obj).message;
          }
        }
        return message;
      },
      items44,
    );
    tmp2Result34 = tmp2(tmp3[60]);
    items45 = [];
    items45[0] = closure_43;
    stateFromStoresObject2 = tmp2Result34.useStateFromStoresObject(
      items45,
      () => ({
        resolvingGiftCodes: GiftCodeStore.getResolvingCodes(),
        resolvedGiftCodes: GiftCodeStore.getResolvedCodes(),
        acceptingGiftCodes: GiftCodeStore.getAcceptingCodes(),
      }),
      [],
    );
    ({ resolvingGiftCodes, resolvedGiftCodes, acceptingGiftCodes } = stateFromStoresObject2);
    tmp2Result35 = tmp2(tmp3[60]);
    items46 = [];
    items46[0] = closure_11;
    items47 = [];
    items47[0] = id;
    stateFromStores20 = tmp2Result35.useStateFromStores(
      items46,
      () => ChannelRTCStore.getParticipants(id).length,
      items47,
    );
    tmp2Result36 = tmp2(tmp3[60]);
    items48 = [];
    items48[0] = closure_54;
    items49 = [];
    items49[0] = id;
    stateFromStores21 = tmp2Result36.useStateFromStores(items48, () => UploadStore.getFiles(id), items49);
    tmp2Result37 = tmp2(tmp3[60]);
    items50 = [];
    items50[0] = closure_34;
    items51 = [];
    items51[0] = id;
    stateFromStores22 = tmp2Result37.useStateFromStores(
      items50,
      () => ReferencedMessageStore.getReplyIdsForChannel(id),
      items51,
    );
    tmp2Result38 = tmp2(tmp3[60]);
    items52 = [];
    items52[0] = closure_5;
    stateFromStoresObject3 = tmp2Result38.useStateFromStoresObject(
      items52,
      () => ({
        useReducedMotion: stateFromStores2.useReducedMotion,
        roleStyle: stateFromStores2.roleStyle,
        officialMessageStyle: stateFromStores2.officialMessageStyle,
        saturation: stateFromStores2.saturation,
        displayNameStylesEnabled: stateFromStores2.displayNameStylesEnabled,
      }),
      [],
    );
    ({ useReducedMotion, roleStyle, officialMessageStyle, saturation, displayNameStylesEnabled } =
      stateFromStoresObject3);
    tmp2Result39 = tmp2(tmp3[60]);
    items53 = [];
    items53[0] = closure_37;
    items54 = [];
    items54[0] = id;
    stateFromStores23 = tmp2Result39.useStateFromStores(
      items53,
      () => ThreadMessageStore.getChannelThreadsVersion(id),
      items54,
    );
    tmp2Result40 = tmp2(tmp3[60]);
    items55 = [];
    items55[0] = closure_24;
    stateFromStoresObject4 = tmp2Result40.useStateFromStoresObject(items55, () =>
      messageInteractionStates.getMessageInteractionStates(),
    );
    tmp2Result41 = tmp2(tmp3[60]);
    items56 = [];
    items56[0] = closure_23;
    tmp73 = closure_3(
      tmp2Result41.useStateFromStores(
        items56,
        () => {
          items = [
            LocalInteractionComponentStateStore.getInteractionComponentStates(),
            LocalInteractionComponentStateStore.getInteractionComponentStateVersion(),
          ];
          return items;
        },
        [],
        tmp2(tmp3[75]).isVersionEqual,
      ),
      2,
    );
    [tmp74, tmp75] = tmp73;
    tmp2Result42 = tmp2(tmp3[60]);
    items57 = [];
    items57[0] = closure_14;
    stateFromStores24 = tmp2Result42.useStateFromStores(items57, () => hasLoadedExperiments.hasLoadedExperiments);
    tmp2Result43 = tmp2(tmp3[76]);
    isSpamMessageRequest = tmp2Result43.useIsSpamMessageRequest(channel.id);
    tmp2Result44 = tmp2(tmp3[77]);
    tmp79 = null != stateFromStores;
    isMessageRequest = tmp2Result44.useIsMessageRequest(channel.id);
    if (tmp79) {
      tmp80 = stateFromStores.ready || stateFromStores.cached;
      tmp79 = tmp80;
    }
    tmp81 = null != stateFromStores && stateFromStores.cached;
    tmp82 = null != stateFromStores && stateFromStores.ready && !stateFromStores.loadingMore;
    tmp2Result45 = tmp2(tmp3[60]);
    items58 = [];
    items58[0] = closure_21;
    stateFromStores25 = tmp2Result45.useStateFromStores(items58, () => rsvpVersion.getRsvpVersion());
    tmp2Result46 = tmp2(tmp3[60]);
    items59 = [];
    items59[0] = closure_20;
    stateFromStores26 = tmp2Result46.useStateFromStores(items59, () => messagesVersion.getMessagesVersion());
    tmp2Result47 = tmp2(tmp3[60]);
    items60 = [];
    items60[0] = closure_44;
    stateFromStores27 = tmp2Result47.useStateFromStores(items60, () =>
      communicationDisabledVersion.getCommunicationDisabledVersion(),
    );
    tmp2Result48 = tmp2(tmp3[60]);
    items61 = [];
    items61[0] = closure_44;
    items62 = [,];
    items62[0] = guildId;
    items62[1] = stateFromStores;
    stateFromStoresObject5 = tmp2Result48.useStateFromStoresObject(
      items61,
      () => {
        if (null != guildId) {
          if (null != stateFromStores) {
            const item = stateFromStores.forEach((item) => {
              obj = messages_MessagesUtils;
              const messageAuthorMemberUserIds = obj.getMessageAuthorMemberUserIds(item);
              const iter = messageAuthorMemberUserIds[Symbol.iterator]();
              const nextResult = iter.next();
              while (iter !== undefined) {
                let tmp3 = nextResult;
                let member = GuildMemberStore.getMember(guildId, nextResult);
                if (null != member) {
                  obj[tmp3] = tmp7;
                }
                continue;
              }
            });
            return {};
          }
        }
        return {};
      },
      items62,
    );
    tmp2Result49 = tmp2(tmp3[60]);
    items63 = [];
    items63[0] = tmp59;
    stateFromStores28 = tmp2Result49.useStateFromStores(items63, () =>
      PermissionStore.can(constants2.MODERATE_MEMBERS, stateFromStores1),
    );
    tmp2Result50 = tmp2(tmp3[79]);
    id1 = undefined;
    if (stateFromStores1 != null) {
      id1 = stateFromStores1.id;
    }
    tmp2Result51 = tmp2(tmp3[60]);
    items64 = [];
    items64[0] = closure_38;
    stateFromStores29 = tmp2Result51.useStateFromStores(items64, () => locale.locale);
    tmp2Result52 = tmp2(tmp3[80]);
    isPaymentsBlocked = tmp2Result52.useIsPaymentsBlocked();
    tmp2Result53 = tmp2(tmp3[60]);
    items65 = [];
    items65[0] = closure_36;
    stateFromStores30 = tmp2Result53.useStateFromStores(items65, () => {
      let hasJoinedResult = channel.isForumPost();
      if (hasJoinedResult) {
        hasJoinedResult = JoinedThreadsStore.hasJoined(id);
      }
      return hasJoinedResult;
    });
    tmp2Result54 = tmp2(tmp3[60]);
    items66 = [];
    items66[0] = closure_26;
    stateFromStores31 = tmp2Result54.useStateFromStores(items66, () =>
      MediaPostSharePromptStore.shouldDisplayPrompt(id),
    );
    tmp2Result55 = tmp2(tmp3[60]);
    items67 = [];
    items67[0] = closure_32;
    stateFromStores32 = tmp2Result55.useStateFromStores(items67, () => eligible.isEligible());
    tmp2Result56 = tmp2(tmp3[60]);
    items68 = [];
    items68[0] = closure_10;
    stateFromStores33 = tmp2Result56.useStateFromStores(items68, () => stateFromStoresArray9.getLazyCacheStatus());
    tmp2Result57 = tmp2(tmp3[81]);
    messageJumpAndroidKeyboardHeight = tmp2Result57.useMessageJumpAndroidKeyboardHeight();
    tmp96 = tmp26(tmp3[82])();
    tmp2Result58 = tmp2(tmp3[83]);
    channelSummariesExperiment = tmp2Result58.useChannelSummariesExperiment(channel);
    closure_8 = channelSummariesExperiment;
    tmp2Result59 = tmp2(tmp3[60]);
    items69 = [];
    items69[0] = closure_35;
    items70 = [,];
    items70[0] = channelSummariesExperiment;
    items70[1] = channel.id;
    stateFromStores34 = tmp2Result59.useStateFromStores(
      items69,
      () => {
        let selectedSummaryResult = null;
        if (channelSummariesExperiment) {
          selectedSummaryResult = SummaryStore.selectedSummary(channel.id);
        }
        return selectedSummaryResult;
      },
      items70,
    );
    tmp99 = tmp26(tmp3[84])(channel.id);
    items71 = [, , , ,];
    items71[0] = channel.id;
    ({ hasMoreAfter: arr75[1], hasMoreBefore: arr75[2], length: arr75[3], ready: arr75[4] } = stateFromStores);
    effect1 = obj6.useEffect(() => {
      const ready = stateFromStores.ready;
      let hasMoreAfter = !ready;
      if (ready) {
        hasMoreAfter = 0 !== stateFromStores.length;
      }
      if (!hasMoreAfter) {
        hasMoreAfter = stateFromStores.hasMoreBefore;
      }
      if (!hasMoreAfter) {
        hasMoreAfter = stateFromStores.hasMoreAfter;
      }
      if (!hasMoreAfter) {
        const obj = DimensionActionCreatorsDefault;
        const _Date = Date;
        const result = obj.updateChannelDimensions(channel.id, Date.now(), 1, 1, 0);
      }
    }, items71);
    tmp2Result60 = tmp2(tmp3[86]);
    shouldTrackAnnouncementMessageViews = tmp2Result60.useShouldTrackAnnouncementMessageViews({
      guild: stateFromStores1,
      channel,
      messages: stateFromStores,
      isMessagesReady: tmp79,
    });
    tmp2Result61 = tmp2(tmp3[86]);
    shouldTrackRichPresenceInviteEmbedViews = tmp2Result61.useShouldTrackRichPresenceInviteEmbedViews({
      messages: stateFromStores,
      isMessagesReady: tmp79,
    });
    tmp2Result62 = tmp2(tmp3[86]);
    shouldTrackOfficialMessageViews = tmp2Result62.useShouldTrackOfficialMessageViews({
      guild: stateFromStores1,
      messages: stateFromStores,
      isMessagesReady: tmp79,
    });
    tmp2Result63 = tmp2(tmp3[86]);
    shouldTrackVoiceInviteEmbedViews = tmp2Result63.useShouldTrackVoiceInviteEmbedViews({
      messages: stateFromStores,
      isMessagesReady: tmp79,
    });
    tmp2Result64 = tmp2(tmp3[87]);
    shouldDisplaySpoilerObscurity = tmp2Result64.useShouldDisplaySpoilerObscurity(channel);
    tmp2Result65 = tmp2(tmp3[88]);
    items72 = [,];
    items72[0] = id;
    items72[1] = guildId;
    isAgeVerified = tmp2Result65.useIsAgeVerified();
    effect2 = obj6.useEffect(() => {
      stateFromStores(id[89]).handleChannelSelect();
      return () => {
        stateFromStores(id[89]).handleChannelSelect();
      };
    }, items72);
    tmp2Result66 = tmp2(tmp3[90]);
    shouldDisableInteractiveComponents = tmp2Result66.useShouldDisableInteractiveComponents(channel.id);
    items73 = [];
    closure_9 = items73;
    tmp109 = closure_29(channel.id);
    item = stateFromStores.forEach((messageReference) => {
      messageReference = messageReference.messageReference;
      let message_id;
      if (messageReference != null) {
        message_id = messageReference.message_id;
      }
      if (null != message_id) {
        items73.push(message_id);
      }
    });
    tmp111 = closure_30(items73);
    tmp2Result67 = tmp2(tmp3[60]);
    items74 = [];
    items74[0] = closure_15;
    items75 = [];
    items75[0] = id;
    stateFromStores35 = tmp2Result67.useStateFromStores(
      items74,
      () => ExplicitMediaStore.getChannelFpInfo(id),
      items75,
    );
    tmp2Result68 = tmp2(tmp3[60]);
    items76 = [];
    items76[0] = closure_28;
    stateFromStores36 = tmp2Result68.useStateFromStores(items76, () => pendingConnection.getPendingConnection());
    tmp114 = tmp26(tmp3[91])();
    tmp115 = tmp26(tmp3[92])(stateFromStores);
    ({ unloadedContentEntryMessageIds, unloadableContentEntryMessageIds } = tmp115);
    tmp2Result69 = tmp2(tmp3[60]);
    items77 = [];
    items77[0] = tmp53;
    stateFromStores37 = tmp2Result69.useStateFromStores(items77, () => {
      const currentUser = authStore2.getCurrentUser();
      let flag;
      if (currentUser != null) {
        flag = currentUser.isStaff();
      }
      if (flag == null) {
        flag = false;
      }
      return flag;
    });
    tmp2Result70 = tmp2(tmp3[60]);
    items78 = [];
    items78[0] = closure_19;
    stateFromStores38 = tmp2Result70.useStateFromStores(items78, () => version.getVersion());
    tmp2Result71 = tmp2(tmp3[93]);
    colorStore = tmp2Result71.useColorStore((palette) => Object.keys(palette.palette).length);
    tmp2Result72 = tmp2(tmp3[60]);
    items79 = [];
    items79[0] = closure_13;
    stateFromStores39 = tmp2Result72.useStateFromStores(items79, () => EmojiStore.getGuildEmoji(guildId));
    tmp2Result73 = tmp2(tmp3[60]);
    items80 = [];
    items80[0] = tmp62;
    items81 = [];
    items81[0] = guildId;
    stateFromStores40 = tmp2Result73.useStateFromStores(
      items80,
      () => {
        if (null == guildId) {
          return null;
        } else {
          const voiceStates = VoiceStateStore.getVoiceStates(tmp);
          return messages_MessagesUtils.getVoiceStateChannelSummaryFromVoiceStates(voiceStates);
        }
      },
      items81,
    );
    tmp2Result74 = tmp2(tmp3[60]);
    items82 = [, , ,];
    items82[0] = closure_59;
    items82[1] = closure_12;
    items82[2] = tmp30;
    items82[3] = closure_41;
    stateFromStoresObject6 = tmp2Result74.useStateFromStoresObject(items82, () => {
      const obj = {};
      const invites = InviteStore.getInvites();
      const values = invites.values();
      const iter = values[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp3 = nextResult;
        channel = nextResult.channel;
        let id1;
        if (channel != null) {
          id1 = channel.id;
        }
        if (null != id1) {
          let obj4 = channel(id[94]);
          if (obj4.isVoiceChannelInvite(tmp3)) {
            id = tmp3.channel.id;
            let guild = tmp3.guild;
            let id2;
            if (guild != null) {
              id2 = guild.id;
            }
            voiceStatesForChannelAlt = voiceStatesForChannelAlt.getVoiceStatesForChannelAlt(id, id2);
            let mapped = voiceStatesForChannelAlt.map((voiceState) => {
              let str = "";
              if (voiceState.voiceState.selfStream) {
                str = "*";
              }
              return "" + str + voiceState.user.id;
            });
            let joined = mapped.join(",");
            let str = startTime.getStartTime(channel.getChannel(id));
            if (str == null) {
              str = "";
            }
            let _HermesInternal = HermesInternal;
            obj[id] = "" + joined + ":" + str;
          }
        }
        continue;
      }
      return obj;
    });
    tmp2Result75 = tmp2(tmp3[60]);
    items83 = [];
    items83[0] = closure_53;
    stateFromStoresArray9 = tmp2Result75.useStateFromStoresArray(items83, () => {
      items = [...closure_1_53.getRemoteActivities(), ...closure_1_53.getHiddenActivities()];
      return items.filter(channel(id[64]).isNotNullish);
    });
    closure_10 = stateFromStoresArray9;
    tmp2Result76 = tmp2(tmp3[60]);
    items84 = [];
    items84[0] = closure_58;
    stateFromStoresObject7 = tmp2Result76.useStateFromStoresObject(items84, () =>
      stateFromStoresArray9.reduce((acc, application_id) => {
        if (null == application_id.application_id) {
          return acc;
        } else {
          state = state.getState(application_id.application_id, constants.JOIN);
          if (null != state) {
            acc[application_id.application_id] = state;
          }
          return acc;
        }
      }, {}),
    );
    tmp2Result77 = tmp2(tmp3[60]);
    items85 = [];
    items85[0] = closure_27;
    stateFromStoresArray10 = tmp2Result77.useStateFromStoresArray(items85, () => {
      items = [authStore.getNewestTokens(), authStore.getApplicationFetchStateVersion()];
      return items;
    }, []);
    tmp2Result78 = tmp2(tmp3[60]);
    items86 = [];
    items86[0] = tmp53;
    stateFromStores41 = tmp2Result78.useStateFromStores(items86, () => {
      const currentUser = authStore2.getCurrentUser();
      let displayNameStyles;
      if (currentUser != null) {
        displayNameStyles = currentUser.displayNameStyles;
      }
      return displayNameStyles;
    });
    tmp2Result79 = tmp2(tmp3[95]);
    socialLayerStorefrontEmbedData = tmp2Result79.useSocialLayerStorefrontEmbedData(stateFromStores);
    tmp127 = tmp26(tmp3[96])(stateFromStores);
    tmp128 = jsxs;
    obj1 = { profile: null, children: null };
    tmp26Result = tmp26(tmp3[97]);
    obj1.profile = tmp2(tmp3[97]).Profiles.Messages;
    isThreadResult = channel.isThread();
    if (isThreadResult) {
      tmp131 = jsx;
      isThreadResult = jsx(tmp26(tmp3[98]), { absolute: true });
    }
    items87 = [,];
    items87[0] = isThreadResult;
    tmp132 = jsx;
    obj86 = {
      ref: global.ref,
      theme: stateFromStores3,
      saturation,
      isStaff: stateFromStores37,
      animateEmoji: setting5,
      animateStickers: setting6,
      containerWidth: tmp114,
      gifAutoPlay: setting7,
      timestampHourCycle: setting8,
      inlineAttachmentMedia: setting,
      inlineEmbedMedia: setting1,
      renderEmbeds: setting2,
      renderReactions: setting3,
      developerMode: setting4,
      roleStyle,
      officialMessageStyle,
      guildId,
      currentUserId: stateFromStores2,
      channelId: id,
      isMessagesReady: tmp79,
      isMessagesCached: tmp81,
      isMessagesAckable: tmp82,
      isMessageRequest,
      isSpamMessageRequest,
      messageAuthorActivities: stateFromStoresObject,
      invites: stateFromStores4,
      appDirectoryEmbedApplications,
      invalidAppDirectoryEmbedApplicationIds,
      invalidApplicationIds: stateFromStoresArray,
      applicationAssetFetchingIds: stateFromStoresArray1,
      messages: stateFromStores,
      messagesWithActivitiesLaunching: stateFromStoresArray6,
      activityInstanceIds: stateFromStoresArray3,
      activityParticipants: stateFromStoresArray5,
      activityInstancePresenceDetails: stateFromStoresArray4,
      appDirectoryEmbedApplicationFetchStates,
      mediaPostPreviewEmbeds: stateFromStores5,
      guildTemplates: stateFromStores6,
      gameOrganizationInvites: stateFromStores8,
      gameOrganizationApplicationConfigs: stateFromStores7,
      joinedGameOrganizationGuildIds: stateFromStoresArray7,
      pendingGameOrganizationJoinFlowCodes: stateFromStores9,
      userProfileEmbedUsers: tmp47,
      buildOverrides: stateFromStores10,
      fetchingSkuIds: stateFromStoresArray2,
      socialLayerStorefrontEmbedData,
      conjureProjectLinkEmbeds: tmp127,
      experimentEmbeds: codedLinksExperimentEmbeds,
      quests,
      isFetchingCurrentQuests,
      editingMessageId: stateFromStores12,
      replyingMessageId: stateFromStores13,
      oldestUnreadMessageId: stateFromStores14,
      canChat: stateFromStores15,
      canSendMessages: stateFromStores16,
      isCallActive: tmp61,
      voiceStatePrivateChannelId: stateFromStores17,
      currentClientVoiceChannelId: stateFromStores18,
      voiceStateChannelIdSummaryForGuild: stateFromStores40,
      resolvingGiftCodes,
      resolvedGiftCodes,
      acceptingGiftCodes,
      participantsLength: stateFromStores20,
      uploads: stateFromStores21,
      repliedIds: stateFromStores22,
      useReducedMotion,
      displayNameStylesEnabled,
      channelThreadsVersion: stateFromStores23,
      rsvpVersion: stateFromStores25,
      failedMessagesVersion: stateFromStores26,
      communicationDisabledVersion: stateFromStores27,
      messageAuthorMembers: stateFromStoresObject5,
      forwardGuildsVersion: stateFromStores38,
      interactionStates: stateFromStoresObject4,
      interactionComponentStates: tmp74,
      interactionComponentStatesVersion: tmp75,
      hasLoadedExperiments: null,
      guildSystemChannelFlags: null,
      currentUserCommunicationDisabled: null,
      renderCommunicationDisabled: null,
      userSettingsLocale: null,
      paymentsBlocked: null,
      isFollowingForumPost: null,
      showMediaPostSharePrompt: null,
      showPushFeedback: null,
      cacheStoreLoaded: null,
      androidKeyboardHeight: null,
      selectedSummary: null,
      selectedConversation: null,
      keyboardType: null,
      shouldTrackAnnouncementMessageViews: null,
      shouldTrackRichPresenceInviteEmbedViews: null,
      shouldTrackOfficialMessageViews: null,
      shouldTrackVoiceInviteEmbedViews: null,
      shouldObscureSpoiler: null,
      shouldDisableInteractiveComponents: null,
      channelPolls: null,
      messageReferencePolls: null,
      explicitMediaFalsePositiveInfo: null,
      familyCenterPendingConnection: null,
      threadStartingReferenceMessage: null,
      unloadedContentEntryMessageIds: null,
      unloadableContentEntryMessageIds: null,
      resolvedReferralTrialOfferIds: null,
      referralTrialOfferId: null,
      isPremiumTier2User: null,
      activityInviteMessageIds: null,
      guildInviteColorsFetched: null,
      isAgeVerified: null,
      guildEmojis: null,
      enableSwipeActions: null,
      selfActivities: null,
      activityLaunchJoinStates: null,
      authorizedAppsTokens: null,
      currentUserDisplayNameStyles: null,
      voiceInviteDataByChannelId: null,
      officialMessageColor: null,
    };
    tmp26Result1 = tmp26(tmp3[99]);
    if (stateFromStores24) {
      stateFromStores24 = tmp79;
    }
    obj86.hasLoadedExperiments = stateFromStores24;
    obj86.guildSystemChannelFlags = systemChannelFlags;
    obj86.currentUserCommunicationDisabled = tmp27(tmp2Result50.useCurrentUserCommunicationDisabled(id1), 2)[1];
    obj86.renderCommunicationDisabled = stateFromStores28;
    obj86.userSettingsLocale = stateFromStores29;
    obj86.paymentsBlocked = isPaymentsBlocked;
    obj86.isFollowingForumPost = stateFromStores30;
    obj86.showMediaPostSharePrompt = stateFromStores31;
    obj86.showPushFeedback = stateFromStores32;
    obj86.cacheStoreLoaded = "initializing" !== stateFromStores33;
    obj86.androidKeyboardHeight = messageJumpAndroidKeyboardHeight;
    obj86.selectedSummary = stateFromStores34;
    obj86.selectedConversation = tmp99;
    obj86.keyboardType = tmp96;
    obj86.shouldTrackAnnouncementMessageViews = shouldTrackAnnouncementMessageViews;
    obj86.shouldTrackRichPresenceInviteEmbedViews = shouldTrackRichPresenceInviteEmbedViews;
    obj86.shouldTrackOfficialMessageViews = shouldTrackOfficialMessageViews;
    obj86.shouldTrackVoiceInviteEmbedViews = shouldTrackVoiceInviteEmbedViews;
    obj86.shouldObscureSpoiler = shouldDisplaySpoilerObscurity;
    obj86.shouldDisableInteractiveComponents = shouldDisableInteractiveComponents;
    obj86.channelPolls = tmp109;
    obj86.messageReferencePolls = tmp111;
    obj86.explicitMediaFalsePositiveInfo = stateFromStores35;
    obj86.familyCenterPendingConnection = stateFromStores36;
    obj86.threadStartingReferenceMessage = stateFromStores19;
    obj86.unloadedContentEntryMessageIds = unloadedContentEntryMessageIds;
    obj86.unloadableContentEntryMessageIds = unloadableContentEntryMessageIds;
    obj86.resolvedReferralTrialOfferIds = stateFromStoresArray8;
    id2 = undefined;
    if (trialOffer != null) {
      id2 = trialOffer.id;
    }
    obj86.referralTrialOfferId = id2;
    obj86.isPremiumTier2User = stateFromStores11;
    obj86.activityInviteMessageIds = tmp29;
    obj86.guildInviteColorsFetched = colorStore;
    obj86.isAgeVerified = isAgeVerified;
    obj86.guildEmojis = stateFromStores39;
    obj86.enableSwipeActions = isMessageSwipeActionsEnabled;
    obj86.selfActivities = stateFromStoresArray9;
    obj86.activityLaunchJoinStates = stateFromStoresObject7;
    obj86.authorizedAppsTokens = stateFromStoresArray10;
    obj86.currentUserDisplayNameStyles = stateFromStores41;
    obj86.voiceInviteDataByChannelId = stateFromStoresObject6;
    officialMessageColor = undefined;
    if (stateFromStores1 != null) {
      officialMessageColor = stateFromStores1.officialMessageColor;
    }
    obj86.officialMessageColor = officialMessageColor;
    merged1 = Object.assign(merged);
    items87[1] = tmp132(tmp26Result1, obj86);
    obj1.children = items87;
    return tmp128(tmp26Result, obj1);
  }
}
const PollsInteractionStore = fn(11779);
({ useChannelPollInteractions: closure_29, useMessagePollInteractions: closure_30 } = PollsInteractionStore);
const Constants = fn(1071);
({
  ActivityActionTypes: closure_60,
  ChannelTypesSets: closure_61,
  ME: closure_62,
  MessageTypes: closure_63,
  Permissions: closure_64,
} = Constants);
let closure_65 = fn(11517).GameOrganizationInviteStates;
const PremiumConstants = fn(1391);
({ PREMIUM_TIER_2_REFERRAL_TRIAL_ID: closure_66, PremiumTypes: closure_67 } = PremiumConstants);
const jsxProd = fn(21);
({ jsx: closure_68, jsxs: closure_69 } = jsxProd);
MessagesConnected.displayName = "MessagesConnected";
const size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/Messages.tsx");

export default MessagesConnected;
