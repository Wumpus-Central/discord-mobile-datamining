// discord_app/actions/MessageActionCreators.tsx
import LoggerDefault from "../modules/debug/Logger.tsx";
import SnowflakeUtilsDefault from "../utils/SnowflakeUtils.tsx";
import DispatcherDefault from "../Dispatcher.tsx";
import util from "../intl/index.native.tsx";
import FlagUtils from "../../discord_common/js/shared/utils/FlagUtils.tsx";
import HelpdeskUtilsDefault from "../utils/HelpdeskUtils.tsx";
import AppAnalyticsUtilsDefault from "../modules/app_analytics/AppAnalyticsUtils.tsx";
import InviteCodeUtils from "../modules/instant_invite/InviteCodeUtils.tsx";
import InviteTypeUtils from "../modules/instant_invite/InviteTypeUtils.tsx";
import _mod6080 from "module_6080" /* 6080 */;
import UploadUtils from "../utils/UploadUtils.tsx";
import ExplicitMediaRedactionUtils from "../modules/explicit_media_redaction/ExplicitMediaRedactionUtils.tsx";
import StreamerApplicationSelectors from "../modules/go_live/utils/StreamerApplicationSelectors.tsx";
import MessageCacheStatsDefault from "../modules/local_message_caching/MessageCacheStats.tsx";
import PremiumGiftingIntentActionCreators from "../modules/premium/gifting/PremiumGiftingIntentActionCreators.tsx";
import getInviteURLDefault from "../modules/instant_invite/getInviteURL.tsx";
import createNonce from "../modules/messages/createNonce.tsx";
import createMessage from "../modules/messages/createMessage.tsx";
import appMessageEmbedTracking from "../modules/applications/message_embed/web/appMessageEmbedTracking.tsx";
import SentMessageIntentsHandlerDefault from "../modules/messages/SentMessageIntentsHandler.android.tsx";
import _slicedToArray from "../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../_runtime/00005_asyncGeneratorStep.js";
import GatewayConnectionStore from "../modules/gateway/GatewayConnectionStore.tsx";
import GuildJoinRequestStore from "../modules/guild_member_verification/GuildJoinRequestStore.tsx";
import GuildTemplateStore from "../modules/guild_templates/GuildTemplateStore.tsx";
import MessageRoundtripTrackerStore from "../modules/messages/MessageRoundtripTrackerStore.tsx";
import PoggermodeSettingsStore from "../modules/poggermode/PoggermodeSettingsStore.tsx";
import PendingReplyStore from "../modules/replies/PendingReplyStore.tsx";
import ReferencedMessageStore from "../modules/replies/ReferencedMessageStore.tsx";
import StickersStore from "../modules/stickers/StickersStore.tsx";
import ApplicationStreamingStore from "../stores/ApplicationStreamingStore.tsx";
import AuthenticationStore from "../stores/AuthenticationStore.tsx";
import ChannelStore from "../stores/ChannelStore.tsx";
import EditMessageStore from "../stores/EditMessageStore.tsx";
import GuildStore from "../stores/GuildStore.tsx";
import InviteStore from "../stores/InviteStore.tsx";
import MessageStore from "../stores/MessageStore.tsx";
import PermissionStore from "../stores/PermissionStore.tsx";
import PresenceStore from "../stores/PresenceStore.tsx";
import ReadStateStore from "../stores/ReadStateStore.tsx";
import UserStore from "../stores/UserStore.tsx";

const createMessageDefault = createMessage;

require = fn;
function trackInvite(channelId) {
  ({ inviteKey, messageId, location: _location, inviteAnalyticsMetadata, overrideProperties } = channelId);
  if (overrideProperties === undefined) {
    overrideProperties = {};
  }
  id = AuthenticationStore.getId();
  const invite = InviteStore.getInvite(inviteKey);
  const result = InviteCodeUtils.parseExtraDataFromInviteKey(inviteKey);
  let result1 = null != invite;
  if (result1) {
    result1 = InviteTypeUtils.isEmbeddedApplicationInvite(invite);
    const tmp3Result = InviteTypeUtils;
  }
  let id1;
  if (invite != null) {
    const target_application = invite.target_application;
    if (target_application != null) {
      id1 = target_application.id;
    }
  }
  if (tmp8) {
    const result2 = appMessageEmbedTracking.trackAppEmbedLinkSent(id1, LinkType.ACTIVITY_INVITE, id);
    const tmp3Result5 = appMessageEmbedTracking;
  }
  const channel1 = ChannelStore.getChannel(channelId.channelId);
  if (null != channel1) {
    if (channel1.isMultiUserDM()) {
      let GDM_INVITE = constants3.GDM_INVITE;
    } else {
      GDM_INVITE = null;
      if (!channel1.isPrivate()) {
        GDM_INVITE = constants3.SERVER_INVITE;
      }
    }
    const obj2 = {};
    let STREAM = GDM_INVITE;
    if (null != invite) {
      STREAM = GDM_INVITE;
      if (invite.state === constants5.RESOLVED) {
        STREAM = GDM_INVITE;
        if (null != invite.channel) {
          const channel = invite.channel;
          obj2.invite_channel_id = channel.id;
          const guild = invite.guild;
          let id2;
          if (guild != null) {
            id2 = guild.id;
          }
          obj2.invite_guild_id = id2;
          obj2.invite_channel_type = channel.type;
          if (null != invite.inviter) {
            obj2.invite_inviter_id = invite.inviter.id;
          }
          if (null != invite.target_application) {
            obj2.application_id = invite.target_application.id;
          }
          const lastActiveStream = ApplicationStreamingStore.getLastActiveStream();
          STREAM = GDM_INVITE;
          if (null != lastActiveStream) {
            STREAM = GDM_INVITE;
            if (lastActiveStream.channelId === channel.id) {
              obj2.destination_user_id = lastActiveStream.ownerId;
              const streamerApplication = StreamerApplicationSelectors.getStreamerApplication(lastActiveStream, PresenceStore);
              let id3 = null;
              if (null != streamerApplication) {
                id3 = streamerApplication.id;
              }
              obj2.application_id = id3;
              STREAM = constants3.STREAM;
              const tmp3Result6 = StreamerApplicationSelectors;
            }
          }
        }
      }
    }
    if (null != inviteAnalyticsMetadata) {
      if (null != inviteAnalyticsMetadata.suggestionData) {
        obj2.is_suggested = inviteAnalyticsMetadata.suggestionData.isAffinitySuggestion;
        obj2.row_num = inviteAnalyticsMetadata.suggestionData.rowNum;
        obj2.num_total = inviteAnalyticsMetadata.suggestionData.numTotal;
        obj2.num_affinity_connections = inviteAnalyticsMetadata.suggestionData.numAffinityConnections;
        obj2.is_filtered = inviteAnalyticsMetadata.suggestionData.isFiltered;
      }
      obj2.source = inviteAnalyticsMetadata.source;
    }
    const obj3 = {};
    const merged = Object.assign(obj2);
    obj3.location = _location;
    obj3.invite_type = STREAM;
    obj3.invite_code = result.baseCode;
    obj3.guild_id = channel1.getGuildId();
    obj3.channel_id = channel1.id;
    obj3.message_id = messageId;
    obj3.send_type = constants4.DIRECT_MESSAGE;
    obj3.invite_guild_scheduled_event_id = result.guildScheduledEventId;
    let inviteInstanceId = InviteCodeUtils.getInviteInstanceId(result.baseCode, messageId);
    if (inviteInstanceId == null) {
      inviteInstanceId = null;
    }
    obj3.invite_instance_id = inviteInstanceId;
    const merged1 = Object.assign(overrideProperties);
    const tmp3Result7 = InviteCodeUtils;
    AppAnalyticsUtilsDefault.trackWithMetadata(constants.INVITE_SENT, obj3);
  } else {
    let tmp12 = null != invite;
    if (tmp12) {
      tmp12 = invite.state === constants5.RESOLVED;
    }
    if (tmp12) {
      tmp12 = null != invite.inviter;
    }
    if (tmp12) {
      const obj4 = { invite_inviter_id: invite.inviter.id };
      if (null != invite.target_application) {
        obj4.application_id = invite.target_application.id;
      }
      const obj5 = {};
      const merged2 = Object.assign(obj4);
      obj5.location = _location;
      obj5.invite_type = constants3.FRIEND_INVITE;
      obj5.invite_code = result.baseCode;
      obj5.message_id = messageId;
      obj5.send_type = constants4.DIRECT_MESSAGE;
      obj5.invite_guild_scheduled_event_id = result.guildScheduledEventId;
      let inviteInstanceId1 = InviteCodeUtils.getInviteInstanceId(result.baseCode, messageId);
      if (inviteInstanceId1 == null) {
        inviteInstanceId1 = null;
      }
      obj5.invite_instance_id = inviteInstanceId1;
      const merged3 = Object.assign(overrideProperties);
      const tmp3Result8 = InviteCodeUtils;
      AppAnalyticsUtilsDefault.trackWithMetadata(constants.INVITE_SENT, obj5);
    }
  }
  tmp8 = null != id1 && result1;
}
const claimClipMessageNotice = fn(6131).claimClipMessageNotice;
const ReferencedMessageState = fn(8511).ReferencedMessageState;
const SlowmodeType = fn(10063).SlowmodeType;
const Constants = fn(1071);
const AbortCodes = Constants.AbortCodes;
({ AnalyticEvents: closure_28, Endpoints: closure_29, Permissions, ChannelTypes: closure_30, LoggingInviteTypes: closure_31, SendTypes: closure_32, InviteStates: items, MessageFlags: closure_34, MAX_MESSAGES_FOR_JUMP: closure_35, MessageTypes: closure_36, AllowedMentionTypes: closure_37, HelpdeskArticles: closure_38, MarketingURLs: closure_39, MessageReferenceTypes: closure_40, LOCAL_BOT_ID: closure_41, NON_USER_BOT_DISCRIMINATOR: closure_42, MessageStates: closure_43, ActivityActionTypes: closure_44 } = Constants);
const LinkType = fn(11856).LinkType;
const GuildTemplateStates = fn(6134).GuildTemplateStates;
const MessageConstants = fn(5304);
({ FileUploadErrorTypes: closure_47, MessageSendLocation: closure_48 } = MessageConstants);
const MediaPlayerManager = fn(17).NativeModules.MediaPlayerManager;
const logger = new LoggerDefault("MessageActionCreators");
const tmp5 = new LoggerDefault("MessageActionCreators");
let closure_51 = new LoggerDefault("MessageQueue");
let c52 = false;
class RemoteFetch {
  constructor() {
    return Object.assign({ completed: false });
  }
}
RemoteFetch.prototype["markComplete"] = function markComplete() {
  this.completed = true;
};
let closure_55 = {
  [AbortCodes.SLOWMODE_RATE_LIMITED]: {
    messageName: "SLOWMODE_RATE_LIMITED",
    messageGetter(rateLimitPerUser) {
      const intl = util.intl;
      return intl.formatToPlainString(util.t.IWntYg, { seconds: rateLimitPerUser.rateLimitPerUser });
    }
  },
  [AbortCodes.INVALID_MESSAGE_SEND_NO_MUTUAL_GUILDS]: {
    messageName: "INVALID_MESSAGE_SEND_NO_MUTUAL_GUILDS",
    messageGetter(rawRecipients) {
      const articleURL = HelpdeskUtilsDefault.getArticleURL(constants7.DM_COULD_NOT_BE_DELIVERED);
      rawRecipients = rawRecipients.rawRecipients;
      if (rawRecipients == null) {
        rawRecipients = [];
      }
      if (rawRecipients.isDM()) {
        if (1 === rawRecipients.length) {
          if (rawRecipients.some((bot) => bot.bot)) {
            const intl2 = util.intl;
            const obj2 = { helpUrl: articleURL };
            let formatToPlainStringResult = intl2.formatToPlainString(util.t.SkGL7l, obj2);
          }
          return formatToPlainStringResult;
        }
      }
      const intl = util.intl;
      formatToPlainStringResult = intl.formatToPlainString(util.t.llTkqr, { helpUrl: articleURL });
    }
  },
  [AbortCodes.INVALID_MESSAGE_SEND_USER]: {
    messageName: "INVALID_MESSAGE_SEND_USER",
    messageGetter() {
      const intl = util.intl;
      const obj = { helpUrl: HelpdeskUtilsDefault.getArticleURL(constants7.DM_COULD_NOT_BE_DELIVERED) };
      return intl.formatToPlainString(util.t.SkGL7l, obj);
    }
  },
  [AbortCodes.TOO_MANY_THREADS]: {
    messageName: "TOO_MANY_THREADS",
    messageGetter(isForumLikeChannel) {
      if (!isForumLikeChannel.isForumLikeChannel()) {
        if (!isForumLikeChannel.isForumPost()) {
          const intl = util.intl;
          let stringResult = intl.string(util.t["5EMPA7"]);
        }
        return stringResult;
      }
      const intl2 = util.intl;
      stringResult = intl2.string(util.t["/jUd2+"]);
    }
  },
  [AbortCodes.TOO_MANY_ANNOUNCEMENT_THREADS]: {
    messageName: "TOO_MANY_ANNOUNCEMENT_THREADS",
    messageGetter() {
      const intl = util.intl;
      return intl.string(util.t["aY+lLC"]);
    }
  },
  [AbortCodes.HARMFUL_LINK_MESSAGE_BLOCKED]: {
    messageName: "HARMFUL_LINK_MESSAGE_BLOCKED",
    messageGetter() {
      const intl = util.intl;
      return intl.formatToPlainString(util.t.zSG3Qy, { helpUrl: constants8.HARMFUL_LINKS });
    }
  },
  [AbortCodes.HARMFUL_URL_BLOCKED]: {
    messageName: "HARMFUL_URL_BLOCKED",
    messageGetter() {
      const intl = util.intl;
      return intl.string(util.t.WxX2Fd);
    }
  },
  [AbortCodes.EMAIL_VERIFICATION_REQUIRED]: {
    messageName: "BOT_REQUIRES_EMAIL_VERIFICATION",
    messageGetter() {
      const intl = util.intl;
      return intl.string(util.t.k1Cjqr);
    }
  },
  [AbortCodes.GUILD_MESSAGE_UPDATE_RATE_LIMIT_EXCEEDED]: {
    messageName: "GUILD_MESSAGE_UPDATE_RATE_LIMIT_EXCEEDED",
    messageGetter() {
      const intl = util.intl;
      return intl.string(util.t.Z5SUuv);
    }
  },
  [AbortCodes.RATE_LIMIT_DM_OPEN]: {
    messageName: "BOT_DM_RATE_LIMITED",
    messageGetter() {
      const intl = util.intl;
      return intl.string(util.t.E8nbNb);
    }
  },
  [AbortCodes.SEND_MESSAGE_TEMPORARILY_DISABLED]: {
    messageName: "BOT_DM_SEND_MESSAGE_TEMPORARILY_DISABLED",
    messageGetter() {
      const intl = util.intl;
      return intl.string(util.t.aRUbah);
    }
  },
  [AbortCodes.INVALID_MESSAGE_SEND_GAME_FRIEND_DM]: {
    messageName: "BOT_DM_SEND_MESSAGE_INVALID_FOR_GAME_FRIEND",
    messageGetter() {
      const intl = util.intl;
      return intl.string(util.t["/meGhR"]);
    }
  },
  [AbortCodes.INVALID_MESSAGE_SEND_PROVISIONAL_ACCOUNT_OFFLINE]: {
    messageName: "BOT_DM_SEND_MESSAGE_INVALID_OFFLINE_PROVISIONAL_ACCOUNT",
    messageGetter() {
      const intl = util.intl;
      return intl.string(util.t.Oc1Zjw);
    }
  },
  [AbortCodes.TOTAL_ATTACHMENT_SIZE_TOO_LARGE]: {
    messageName: "TOTAL_ATTACHMENT_SIZE_TOO_LARGE",
    messageGetter() {
      const intl = util.intl;
      return intl.formatToPlainString(util.t.DYFPg2, { maxSizeMb: UploadUtils.MAX_TOTAL_ATTACHMENT_SIZE_MB });
    }
  },
  [AbortCodes.CLOUD_UPLOAD_NOT_FOUND]: {
    messageName: "CLOUD_UPLOAD_NOT_FOUND",
    messageGetter() {
      const intl = util.intl;
      return intl.string(util.t.bQldfH);
    }
  },
  [AbortCodes.INVALID_PERMISSIONS]: {
    messageName: "INVALID_PERMISSIONS",
    messageGetter() {
      const intl = util.intl;
      return intl.string(util.t.zl4Weq);
    }
  }
};
let obj17 = {
  receiveMessage(channelId, message) {
    let flag = arg2;
    if (arg2 === undefined) {
      flag = false;
    }
    let obj = arg3;
    if (arg3 === undefined) {
      obj = {};
    }
    DispatcherDefault.dispatch({ type: "MESSAGE_CREATE", channelId, message, optimistic: flag, sendMessageOptions: obj, isPushNotification: false });
  },
  sendBotMessage(id, intl, messageName, nonce) {
    if (null != messageName) {
      const obj2 = { message_author: "Clyde", message_name: messageName };
      AppAnalyticsUtilsDefault.trackWithMetadata(constants.AUTOMATED_MESSAGE_RECEIVED, obj2);
    }
    obj17.receiveMessage(id, createMessage.createBotMessage({ messageId: nonce, channelId: id, content: intl, loggingName: messageName }));
    const obj4 = { messageId: nonce, channelId: id, content: intl, loggingName: messageName };
  },
  sendNitroSystemMessage(channelId, content, nonce) {
    const obj = { channelId, nonce, type: constants6.NITRO_NOTIFICATION, content, flags: closure_1_34.EPHEMERAL, author: { id, username: "Nitro Notification", discriminator, avatar: "nitro", bot: true } };
    const obj3 = {};
    const merged = Object.assign(createMessageDefault(obj));
    obj3.state = constants9.SENT;
    obj3.channel_id = channelId;
    obj17.receiveMessage(channelId, obj3, true);
  },
  sendGiftingPromptSystemMessage(channelId, giftingPrompt) {
    const obj = { channelId, type: constants6.GIFTING_PROMPT, content: "", flags: closure_1_34.EPHEMERAL, author: { id, username: "Gifting Prompt", discriminator, avatar: "gifting_prompt", bot: true }, giftingPrompt };
    const obj3 = {};
    const merged = Object.assign(createMessageDefault(obj));
    obj3.state = constants9.SENT;
    obj17.receiveMessage(channelId, obj3, true);
  },
  sendClydeError(c0) {
    let num = code;
    if (code === undefined) {
      num = 0;
    }
    const channel = ChannelStore.getChannel(c0);
    if (null != channel) {
      if (null != closure_55[num]) {
        obj17.sendBotMessage(c0, obj.messageGetter(channel), obj.messageName);
      } else {
        const intl = util.intl;
        const obj2 = { helpUrl: HelpdeskUtilsDefault.getArticleURL(constants7.DM_COULD_NOT_BE_DELIVERED) };
        const _HermesInternal = HermesInternal;
        obj17.sendBotMessage(c0, intl.formatToPlainString(util.t.SkGL7l, obj2), "SEND_FAILED (" + num + ")");
        const formatToPlainStringResult = intl.formatToPlainString(util.t.SkGL7l, obj2);
      }
    }
  },
  sendExplicitMediaClydeError(c0, attachments, EXPLICIT_MEDIA_ADD_MEDIA_TO_FORUM_POST_BLOCKED) {
    const channel = ChannelStore.getChannel(channelId);
    if (null != channel) {
      let obj = { isDM: channel.isDM(), isGDM: channel.isGroupDM() };
      const match = _mod6080.match(obj);
      const withResult = match.with({ isDM: true }, () => {
        const obj = { message: null, messageName: "BOT_DM_EXPLICIT_CONTENT" };
        const intl = require("util").intl;
        obj.message = intl.string(require("util").t["mktny/"]);
        return obj;
      });
      const withResult1 = match.with({ isDM: true }, () => {
        const obj = { message: null, messageName: "BOT_DM_EXPLICIT_CONTENT" };
        const intl = require("util").intl;
        obj.message = intl.string(require("util").t["mktny/"]);
        return obj;
      }).with({ isDM: false, isGDM: true }, () => {
        const obj = { message: null, messageName: "BOT_GDM_EXPLICIT_CONTENT" };
        const intl = require("util").intl;
        obj.message = intl.string(require("util").t["mktny/"]);
        return obj;
      });
      ({ message, messageName } = match.with({ isDM: true }, () => {
        const obj = { message: null, messageName: "BOT_DM_EXPLICIT_CONTENT" };
        const intl = require("util").intl;
        obj.message = intl.string(require("util").t["mktny/"]);
        return obj;
      }).with({ isDM: false, isGDM: true }, () => {
        const obj = { message: null, messageName: "BOT_GDM_EXPLICIT_CONTENT" };
        const intl = require("util").intl;
        obj.message = intl.string(require("util").t["mktny/"]);
        return obj;
      }).otherwise(() => {
        const obj = { message: null, messageName: "BOT_GUILD_EXPLICIT_CONTENT" };
        const intl = require("util").intl;
        obj.message = intl.string(require("util").t.i4AbAS);
        return obj;
      }));
      const otherwiseResult = match.with({ isDM: true }, () => {
        const obj = { message: null, messageName: "BOT_DM_EXPLICIT_CONTENT" };
        const intl = require("util").intl;
        obj.message = intl.string(require("util").t["mktny/"]);
        return obj;
      }).with({ isDM: false, isGDM: true }, () => {
        const obj = { message: null, messageName: "BOT_GDM_EXPLICIT_CONTENT" };
        const intl = require("util").intl;
        obj.message = intl.string(require("util").t["mktny/"]);
        return obj;
      }).otherwise(() => {
        const obj = { message: null, messageName: "BOT_GUILD_EXPLICIT_CONTENT" };
        const intl = require("util").intl;
        obj.message = intl.string(require("util").t.i4AbAS);
        return obj;
      });
      const nonce = createNonce.createNonce();
      obj17.sendBotMessage(channelId, message, messageName, nonce);
      const obj3 = { action: ExplicitMediaRedactionUtils.TrackMediaRedactionActionType.EXPLICIT_MEDIA_FALSE_POSITIVE_CLYDE_MESSAGE_SENT, messageId: nonce, channelId, context: EXPLICIT_MEDIA_ADD_MEDIA_TO_FORUM_POST_BLOCKED };
      const result = ExplicitMediaRedactionUtils.trackMediaRedactionAction(obj3);
      let tmp = null != attachments;
      if (tmp) {
        tmp = attachments.length > 0;
      }
      if (tmp) {
        const obj4 = { type: "MESSAGE_EXPLICIT_CONTENT_FP_CREATE", messageId: nonce, channelId, attachments };
        DispatcherDefault.dispatch(obj4);
      }
    }
  },
  truncateMessages(channelId, truncateBottom, truncateTop) {
    DispatcherDefault.dispatch({ type: "TRUNCATE_MESSAGES", channelId, truncateBottom, truncateTop });
  },
  clearChannel(channelId) {
    DispatcherDefault.dispatch({ type: "CLEAR_MESSAGES", channelId });
  },
  jumpToPresent(channelId, limit) {
    obj17.trackJump(channelId, null, "Present");
    const obj2 = { present: true };
    if (MessageStore.hasPresent(channelId)) {
      const obj3 = { type: "LOAD_MESSAGES_SUCCESS_CACHED", jump: obj2, channelId, limit };
      DispatcherDefault.dispatch(obj3);
    } else {
      const obj5 = { channelId, limit, jump: obj2 };
      const messages = obj17.fetchMessages(obj5);
    }
  },
  trackJump(channelId, id, Present, extraProperties) {
    const merged = Object.assign(extraProperties);
    AppAnalyticsUtilsDefault.trackWithMetadata(constants.JUMP, { context: Present, channel_id: channelId, message_id: id });
  },
  jumpToMessage(arg0) {
    ({ channelId, messageId, flash } = arg0);
    if (flash === undefined) {
      flash = false;
    }
    ({ context, extraProperties, offset } = arg0);
    if (extraProperties === undefined) {
      extraProperties = null;
    }
    ({ isPreload, returnMessageId, skipLocalFetch, jumpType, avoidInitialScroll, onJumpComplete, nitroPrefetchKey } = arg0);
    if (typeof context === "string") {
      obj17.trackJump(channelId, messageId, context, extraProperties);
    }
    if (MediaPlayerManager != null) {
      const pauseAllMediaPlayers = MediaPlayerManager.pauseAllMediaPlayers;
      if (pauseAllMediaPlayers != null) {
        pauseAllMediaPlayers();
      }
    }
    return obj17.fetchMessages({ channelId, limit, jump: { messageId, flash, offset, returnMessageId, jumpType, onJumpComplete }, isPreload, skipLocalFetch, avoidInitialScroll, nitroPrefetchKey });
  },
  focusMessage(channelId) {
    const messages = obj17.fetchMessages({ channelId: channelId.channelId, limit, focus: { messageId: channelId.messageId } });
  },
  fetchMessage(arg0) {
    ({ channelId: require, messageId: importDefault } = arg0);
    return (async () => {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          dependencyMap = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp2;
              const v0 = 0;
              closure_128_0 = undefined;
              const HTTP = v0(1288).HTTP;
              const request = { url: closure_1_29.MESSAGES(_require), query: null, retries: 2, oldFormErrors: true, rejectWithError: null };
              const obj4 = { limit: 1, around };
              request.query = obj4;
              request.rejectWithError = v0(1288).rejectWithMigratedError();
              c2 = 1;
              dependencyMap = 1;
              const obj5 = { value: HTTP.get(request), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            closure_128_0 = value;
            if (closure_128_0.body.length > 0) {
              dependencyMap = 3;
              const obj7 = { value: v0(6237).createMessageRecord(closure_128_0.body[0]), done: true };
              return obj7;
            } else {
              dependencyMap = 3;
              return { value: "JSON", done: "+95" };
            }
          }
        } catch (tmp11) {
          dependencyMap = tmp;
          throw tmp11;
        }
      }
    })();
  },
  fetchMessages(channelId) {
    channelId = channelId.channelId;
    const before = channelId.before;
    const after = channelId.after;
    limit = channelId.limit;
    let jump = channelId.jump;
    ({ focus, truncate } = channelId);
    ({ forICYMI: claimClipMessageNotice, avoidInitialScroll: GatewayConnectionStore, fetchKey } = channelId);
    const nitroPrefetchKey = channelId.nitroPrefetchKey;
    c11 = undefined;
    let merged1;
    ({ isPreload, skipLocalFetch, feature } = channelId);
    const channel = ChannelStore.getChannel(channelId);
    closure_9 = GatewayConnectionStore.isConnectedOrOverlay();
    const timestamp = Date.now();
    if (null != channel) {
      if (channel.type === constants2.GUILD_STORE) {
        return false;
      }
    }
    if (channelId !== channelId(limit[54]).FAKE_PLACEHOLDER_PRIVATE_CHANNEL_ID) {
      const _JSON = JSON;
      const _HermesInternal = HermesInternal;
      logger.log("Fetching messages for " + channelId + " between " + after + " and " + before + ". jump=" + JSON.stringify(jump));
      let obj2 = { channelId, before, after, limit, jump, focus, truncate };
      if (!obj17._tryFetchMessagesCached(obj2)) {
        let fetchMessages = before(tmp5[55]).fetchMessages;
        fetchMessages.recordStart();
        let obj = before(tmp5[56]);
        let tmp8 = fetchKey;
        if (fetchKey == null) {
          tmp8 = timestamp;
        }
        let result = obj.recordChannelFetchStart(channelId, tmp8, before, after, limit);
        if (tmp16) {
          let obj3 = {};
          const merged = Object.assign(focus);
          jump = obj3;
        }
        const orCreate = before(tmp5[57]).getOrCreate(channelId);
        const start = orCreate.loadStart(jump);
        tmp16 = null == jump && null != focus;
        const tmp6Result = before(tmp5[57]);
        before(tmp5[57]).commit(start);
        const tmp6Result3 = before(tmp5[57]);
        before(tmp5[43]).dispatch({ type: "LOAD_MESSAGES" });
        let messageId;
        if (jump != null) {
          messageId = jump.messageId;
        }
        c11 = messageId;
        if (null != nitroPrefetchKey) {
          c11 = undefined;
        }
        if (typeof RemoteFetch === "function") {
          merged1 = Object.assign({ completed: false });
          if (!skipLocalFetch) {
            const self = this;
            if (fetchKey == null) {
              fetchKey = timestamp;
            }
            const localMessages = this.fetchLocalMessages(channelId, fetchKey, before, after, limit, merged1);
          }
          let tmp34;
          if (null != nitroPrefetchKey) {
            const obj4 = { prefetchKey: nitroPrefetchKey };
            tmp34 = obj4;
          }
          const HTTP = tmp4(tmp5[52]).HTTP;
          const request = { url: closure_29.MESSAGES(channelId), query: null, headers: null, retries: 2, oldFormErrors: true, rejectWithError: null };
          const obj5 = { before, after, limit, around: messageId, preload: isPreload, feature };
          request.query = obj5;
          request.headers = tmp34;
          request.rejectWithError = tmp4(tmp5[52]).rejectWithMigratedError();
          value = HTTP.get(request);
          return value.then((result) => {
            let body = result;
            const fetchMessages = before(limit[55]).fetchMessages;
            fetchMessages.recordEnd();
            const dispatchMessages = before(limit[55]).dispatchMessages;
            dispatchMessages.measure(() => {
              body = body.body;
              let flag = null != c11;
              if (!flag) {
                let tmp7 = body.length === limit;
                if (tmp7) {
                  let tmp8 = tmp2;
                  if (!tmp2) {
                    tmp8 = null == before && null == after;
                    const tmp9 = null == before && null == after;
                  }
                  tmp7 = tmp8;
                }
                flag = tmp7;
              }
              let flag2 = null != c11;
              if (!flag2) {
                let tmp10 = tmp4;
                if (tmp4) {
                  tmp10 = body.length === limit;
                }
                flag2 = tmp10;
              }
              let flag3 = flag2;
              let tmp12 = flag;
              if (null != c11) {
                const _Math = Math;
                const rounded = Math.floor(limit / 2);
                items = [c11];
                HermesBuiltin.arraySpread(body.map((id) => id.id), 1);
                const found = items.filter((item, index, arr) => arr.indexOf(item) === index);
                const sorted = found.sort(SnowflakeUtilsDefault.compare);
                const index = sorted.indexOf(c11);
                if (index < rounded + limit % 2 - 1) {
                  flag = false;
                }
                if (body.length - index < rounded) {
                  flag2 = false;
                }
                flag3 = flag2;
                tmp12 = flag;
                if (flag2) {
                  flag3 = flag2;
                  tmp12 = flag;
                  if (body.length > 0) {
                    flag3 = flag2;
                    tmp12 = flag;
                    if (body[0].id === ReadStateStore.lastMessageId(channelId)) {
                      flag3 = false;
                      tmp12 = flag;
                    }
                  }
                }
              }
              logger.log("Fetched " + body.length + " messages for " + channelId + " isBefore:" + null != before + " isAfter:" + null != after);
              merged1.markComplete();
              const obj2 = { type: "LOAD_MESSAGES_SUCCESS", channelId, messages: body, isBefore: null != before, isAfter: null != after, before, after, hasMoreBefore: tmp12, hasMoreAfter: flag3, limit, jump, forICYMI, isStale: null, truncate: null, avoidInitialScroll: null, requestStartTime: null };
              let tmp19 = !closure_9;
              if (closure_9) {
                tmp19 = GatewayConnectionStore.lastTimeConnectedChanged() >= timestamp;
              }
              obj2.isStale = tmp19;
              obj2.truncate = truncate;
              obj2.avoidInitialScroll = avoidInitialScroll;
              obj2.requestStartTime = timestamp;
              DispatcherDefault.dispatch(obj2);
              let tmp24 = fetchKey;
              if (fetchKey == null) {
                tmp24 = timestamp;
              }
              const result = MessageCacheStatsDefault.recordChannelFetchedNetwork(channelId, tmp24, before, after, limit, body);
            });
            return true;
          }, () => {
            logger.log("Failed to fetch messages for " + channelId);
            DispatcherDefault.dispatch({ type: "LOAD_MESSAGES_FAILURE", channelId, jump });
            return false;
          });
        } else {
          throw new TypeError("Trying to call a non-function");
        }
        const tmp6Result4 = before(tmp5[43]);
      }
    }
  },
  fetchLocalMessages(channelId, fetchKey, before, after, limit, merged1) {
    closure_0 = channelId;
    closure_1 = fetchKey;
    closure_2 = before;
    closure_3 = after;
    closure_4 = limit;
    asyncGeneratorStep = merged1;
    return (async () => {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj5 = { value, done: true };
          return obj5;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          dependencyMap = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              closure_128_0 = undefined;
              closure_128_1 = undefined;
              closure_128_2 = undefined;
              closure_128_3 = undefined;
              basicChannel = basicChannel.getBasicChannel(closure_0);
              closure_128_0 = basicChannel;
              const orCreate = tmp2(6624).getOrCreate(closure_0);
              const obj13 = tmp2(6624);
              const databaseResult = tmp2(5178).database();
              closure_128_1 = databaseResult;
              if (null != databaseResult) {
                if (null != basicChannel) {
                  if (null == closure_2) {
                    if (null == closure_3) {
                      if (orCreate.ready) {
                        if (!orCreate.cached) {
                          tmp2(9).addLocalMessages(closure_0, -2);
                          const obj8 = tmp2(9);
                        }
                      }
                      c2 = 1;
                      dependencyMap = 1;
                      const obj10 = { value: num2(5198).tryLoadAsync(async () => closure_1(closure_3[61]).load(closure_1_1, num2, limit)), done: false };
                      return obj10;
                    }
                    dependencyMap = 3;
                  }
                }
              }
              const obj14 = tmp2(5178);
              tmp2(9).addLocalMessages(closure_0, -1);
              const obj7 = tmp2(9);
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            closure_128_2 = value;
            if (null == closure_128_2) {
              tmp2(9).addLocalMessages(closure_129_0, -3);
              const obj = tmp2(9);
            }
          }
          const _HermesInternal = HermesInternal;
          logger.log("fetched " + closure_128_2.messages.length + " messages from local database (channel_id: " + closure_129_0 + ", remote_fetch_completed: " + closure_129_5.completed + ")");
          tmp2(9).addLocalMessages(closure_129_0, closure_128_2.messages.length);
          if (!closure_129_5.completed) {
            if (closure_128_2.messages.length > num2) {
              let tmp30 = closure_128_2.messages.length >= closure_129_4;
              if (tmp30) {
                tmp30 = closure_128_2.connectionId === GatewayConnectionStore.lastTimeConnectedChanged();
              }
              closure_128_3 = tmp30;
              const obj3 = tmp2(9849);
              const result = obj3.recordChannelFetchedLocal(closure_129_0, closure_129_1, closure_129_2, closure_129_3, closure_129_4, closure_128_2.messages);
              const obj12 = { type: "LOCAL_MESSAGES_LOADED", guildId: closure_128_0.guild_id, channelId: closure_129_0, users: closure_128_2.users, members: closure_128_2.members, messages: closure_128_2.messages, stale: !closure_128_3 };
              tmp2(572).dispatch(obj12);
              const obj4 = tmp2(572);
            }
          }
          const obj2 = tmp2(9);
        } catch (tmp64) {
          dependencyMap = tmp;
          throw tmp64;
        }
      }
    })();
  },
  fetchNewLocalMessages(channelId, gesture) {
    closure_0 = channelId;
    closure_1 = gesture;
    return (async () => {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj4 = { value, done: true };
          return obj4;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          dependencyMap = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              const v0 = 0;
              closure_128_0 = undefined;
              closure_128_1 = undefined;
              let orCreate;
              closure_128_3 = undefined;
              closure_128_4 = undefined;
              closure_128_5 = undefined;
              basicChannel = basicChannel.getBasicChannel(closure_0);
              closure_128_0 = basicChannel;
              const databaseResult = tmp2(5178).database();
              closure_128_1 = databaseResult;
              if (null != databaseResult) {
                if (null != basicChannel) {
                  orCreate = tmp2(6624).getOrCreate(closure_0);
                  if (!orCreate.hasMoreAfter) {
                    c2 = 1;
                    dependencyMap = 1;
                    const obj6 = { value: v0(5198).tryLoadAsync(async () => closure_1(9838).load(closure_1_1, c0, closure_1)), done: false };
                    return obj6;
                  }
                  const obj2 = tmp2(6624);
                }
              }
              dependencyMap = 3;
              const obj10 = tmp2(5178);
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_128_3 = value;
            if (null != closure_128_3) {
              orCreate = tmp2(6624).getOrCreate(closure_129_0);
              const lastResult = orCreate.last();
              id = undefined;
              if (lastResult != null) {
                id = lastResult.id;
              }
              closure_128_4 = id;
              if (null == closure_128_4) {
                let messages = closure_128_3.messages;
              } else {
                const messages1 = closure_128_3.messages;
                messages = messages1.filter((id) => closure_1(11).compare(id.id, closure_1_4) > 0);
              }
              closure_128_5 = messages;
              const _HermesInternal = HermesInternal;
              logger.log("Fetched " + closure_128_3.messages.length + " messages from the cache after foregrounding. " + closure_128_5.length + " are new");
              if (0 !== closure_128_5.length) {
                const obj9 = { type: "LOCAL_MESSAGES_LOADED", guildId: closure_128_0.guild_id, channelId: closure_129_0, users: closure_128_3.users, members: closure_128_3.members, messages: closure_128_5, stale: true };
                tmp2(572).dispatch(obj9);
                const obj8 = tmp2(572);
              }
              const obj7 = tmp2(6624);
            }
          }
          dependencyMap = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp27) {
          dependencyMap = tmp;
          throw tmp27;
        }
      }
    })();
  },
  _tryFetchMessagesCached(arg0) {
    ({ channelId, before, after, limit, jump, focus, truncate } = arg0);
    const messages = MessageStore.getMessages(channelId);
    if (!messages.cached) {
      if (messages.ready) {
        let messageId;
        if (jump != null) {
          messageId = jump.messageId;
        }
        if (null == messageId) {
          let messageId1;
          if (focus != null) {
            messageId1 = focus.messageId;
          }
          if (null == messageId1) {
            if (null != before) {
              if (messages.hasBeforeCached(before)) {
                const obj = { type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId, before, limit, truncate };
                DispatcherDefault.dispatch(obj);
                let flag = true;
              }
              return flag;
            }
            const tmp4 = null == after || !messages.hasAfterCached(after);
            flag = !tmp4;
            if (!tmp4) {
              const obj3 = { type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId, after, limit, truncate };
              DispatcherDefault.dispatch(obj3);
              flag = true;
            }
          }
        }
        let messageId2;
        if (jump != null) {
          messageId2 = jump.messageId;
        }
        if (null != messageId2) {
          if (messages.has(jump.messageId, false)) {
            const obj5 = { type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId, jump, limit, truncate };
            DispatcherDefault.dispatch(obj5);
            return true;
          }
        }
        let messageId3;
        if (focus != null) {
          messageId3 = focus.messageId;
        }
        let tmp13 = jump;
        if (null != messageId3) {
          if (messages.has(focus.messageId, false)) {
            const obj6 = { type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId, focus, limit, truncate };
            DispatcherDefault.dispatch(obj6);
            return true;
          } else {
            const obj13 = {};
            const merged = Object.assign(focus);
            tmp13 = obj13;
          }
        }
        let messageId4;
        if (tmp13 != null) {
          messageId4 = tmp13.messageId;
        }
        let num = 0;
        if (null != messageId4) {
          let messageId5;
          if (tmp13 != null) {
            messageId5 = tmp13.messageId;
          }
          num = SnowflakeUtilsDefault.extractTimestamp(messageId5);
        }
        const firstResult = messages.first();
        const lastResult = messages.last();
        const hasMoreBefore = messages.hasMoreBefore;
        let flag4 = !hasMoreBefore;
        if (!hasMoreBefore) {
          flag4 = null != firstResult;
        }
        if (flag4) {
          flag4 = SnowflakeUtilsDefault.extractTimestamp(firstResult.id) >= num;
        }
        if (!flag4) {
          const hasMoreAfter = messages.hasMoreAfter;
          let tmp25 = !hasMoreAfter;
          if (!hasMoreAfter) {
            tmp25 = null != lastResult;
          }
          if (tmp25) {
            tmp25 = SnowflakeUtilsDefault.extractTimestamp(lastResult.id) <= num;
          }
          flag4 = tmp25;
        }
        if (!flag4) {
          let tmp28 = null != firstResult && null != lastResult;
          if (tmp28) {
            tmp28 = SnowflakeUtilsDefault.extractTimestamp(firstResult.id) < num;
          }
          if (tmp28) {
            tmp28 = SnowflakeUtilsDefault.extractTimestamp(lastResult.id) > num;
          }
          flag4 = tmp28;
        }
        if (flag4) {
          const obj15 = { type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId, jump: tmp13, limit };
          DispatcherDefault.dispatch(obj15);
          flag4 = true;
        }
        return flag4;
      }
    }
    return false;
  },
  sendMessage(arg0, arg1) {
    closure_0 = arg0;
    closure_1 = arg1;
    let flag = arg2;
    if (arg2 === undefined) {
      flag = true;
    }
    closure_3 = arg3;
    return (async () => {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === dependencyMap) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_2 = tmp5;
              closure_129_0 = undefined;
              closure_129_1 = undefined;
              closure_129_2 = undefined;
              if (tmp2.reaction) {
                c4 = 3;
                const obj5 = { value: Promise.resolve(), done: true };
                return obj5;
              } else {
                dependencyMap = 1;
                c4 = 1;
                const obj6 = { value: tmp2(15521)(closure_0), done: false };
                return obj6;
              }
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_129_0 = value;
            if (null != closure_129_0) {
              c4 = 3;
              const obj8 = { value: obj17.sendMessage(closure_129_0, closure_130_1, closure_130_2, closure_130_3), done: true };
              return obj8;
            } else {
              const nonce = closure_130_3.nonce;
              closure_0 = nonce;
              if (nonce == null) {
                closure_0 = closure_0(10907).createNonce();
                const obj = closure_0(10907);
              }
              closure_129_1 = closure_0;
              const obj9 = {};
              const merged = Object.assign(closure_130_3);
              obj9.nonce = closure_129_1;
              closure_130_3 = obj9;
              closure_129_2 = tmp2(11352).backgroundify(function _trySend() {
                return closure_2_56._sendMessage(closure_1_0, closure_1_1, dependencyMap);
              }, undefined);
              if (null == closure_130_3.scheduledTimestamp) {
                const result = MessageRoundtripTrackerStore.recordMessageSendAttempt(closure_130_0, closure_129_1, closure_130_3);
              }
              if (ready.isReady(closure_130_0)) {
                closure_129_2();
              } else {
                if (closure_130_2) {
                  if (closure_130_0 !== closure_0(8532).FAKE_PLACEHOLDER_PRIVATE_CHANNEL_ID) {
                    const _HermesInternal = HermesInternal;
                    logger.info("Waiting for channel " + closure_130_0 + " to be ready before sending.");
                    new Promise((arg0, arg1) => {
                      closure_0 = arg0;
                      closure_1 = arg1;
                      ready.whenReady(closure_1_0, () => {
                        logger.info("Channel " + closure_0 + " is ready for sending now.");
                        closure_2_2().then(closure_0, closure_1);
                      });
                    });
                  }
                }
                closure_129_2();
              }
              c4 = 3;
              const obj3 = tmp2(11352);
            }
          }
        } catch (tmp61) {
          c4 = tmp;
          throw tmp61;
        }
      }
    })();
  },
  getSendMessageOptionsForReply(pendingReply) {
    if (null == pendingReply) {
      let obj = {};
    } else {
      const channel = pendingReply.channel;
      const guildId = channel.getGuildId();
      obj = { messageReference: null, allowedMentions: null, mediaMention: null };
      const obj2 = { guild_id: guildId, channel_id: pendingReply.channel.id, message_id: pendingReply.message.id };
      obj.messageReference = obj2;
      let tmp2;
      if (!pendingReply.shouldMention) {
        const obj3 = { parse: null, replied_user: false };
        const _Object = Object;
        obj3.parse = Object.values(closure_1_37);
        tmp2 = obj3;
      }
      obj.allowedMentions = tmp2;
      obj.mediaMention = pendingReply.mediaMention;
    }
    return obj;
  },
  getSendMessageOptionsForStickers(stickers) {
    stickers = stickers.stickers;
    if (null != stickers) {
      if (0 !== stickers.length) {
        if (!tmp) {
          let obj = { stickerIds: stickers };
        }
        return obj;
      }
    }
    obj = {};
  },
  getSendMessageOptionsForScheduledMessage(scheduledTimestamp) {
    scheduledTimestamp = scheduledTimestamp.scheduledTimestamp;
    if (null == scheduledTimestamp) {
      let obj = {};
    } else {
      obj = { scheduledTimestamp };
    }
    return obj;
  },
  getSendMessageOptions(pendingReply) {
    const merged = Object.assign(obj17.getSendMessageOptionsForReply(pendingReply.pendingReply));
    const merged1 = Object.assign(pendingReply);
    const merged2 = Object.assign(obj17.getSendMessageOptionsForStickers({}));
    const merged3 = Object.assign(pendingReply);
    const merged4 = Object.assign(obj17.getSendMessageOptionsForScheduledMessage({}));
    return {};
  },
  sendInvite(arg0, arg1, location, inviteAnalyticsMetadata, arg4) {
    const tmp = getInviteURLDefault(arg1);
    let content = tmp;
    if (null != arg4) {
      const _HermesInternal = HermesInternal;
      content = "" + arg4 + "\n" + tmp;
    }
    return obj17._sendMessage(arg0, { content, tts: false, validNonShortcutEmojis: [], invalidEmojis: [] }, { location, inviteAnalyticsMetadata });
  },
  sendActivityBookmark(arg0, content, location, inviteAnalyticsMetadata) {
    return obj17._sendMessage(arg0, { content, tts: false, validNonShortcutEmojis: [], invalidEmojis: [] }, { location, inviteAnalyticsMetadata });
  },
  sendStickers(id, items1) {
    let str = result1;
    if (result1 === undefined) {
      str = "";
    }
    let flag = arg4;
    if (arg4 === undefined) {
      flag = false;
    }
    if (typeof str === "string") {
      const obj = { content: str, invalidEmojis: [], validNonShortcutEmojis: [], tts: flag };
      let tmp = obj;
    } else {
      const obj2 = {};
      const merged = Object.assign(str);
      let tts = str.tts;
      if (tts == null) {
        tts = flag;
      }
      obj2.tts = tts;
      tmp = obj2;
    }
    const obj3 = {};
    const merged1 = Object.assign(arg3);
    obj3.stickerIds = items1;
    return obj17._sendMessage(id, tmp, obj3);
  },
  sendGreetMessage(id, stickerId) {
    const _require = id;
    closure_1 = stickerId;
    let obj = sendMessageOptionsForReply;
    if (sendMessageOptionsForReply === undefined) {
      obj = {};
    }
    ({ messageReference, allowedMentions } = obj);
    const HTTP = require("HTTPUtils").HTTP;
    const request = { url: closure_29.MESSAGES_GREET(id), body: null, oldFormErrors: true, failImmediatelyWhenRateLimited: true, rejectWithError: require("HTTPUtils").rejectWithMigratedError(), context: { location: constants10.GREET } };
    const obj2 = { sticker_ids: null, allowed_mentions: allowedMentions, message_reference: messageReference };
    items = [stickerId];
    obj2.sticker_ids = items;
    request.body = obj2;
    let obj3 = { location: constants10.GREET };
    const obj4 = require("HTTPUtils");
    return HTTP.post(request).then((body) => {
      SentMessageIntentsHandlerDefault.donateSentMessage(body.body.content, closure_0);
      obj17.receiveMessage(closure_0, body.body);
      const obj3 = { type: "STICKER_TRACK_USAGE", stickerIds: null };
      items = [closure_1];
      obj3.stickerIds = items;
      DispatcherDefault.dispatch(obj3);
      return body;
    }, (messageId) => {
      logger.log("Failed to send greeting");
      if (429 !== messageId.status) {
        obj17.sendClydeError(channelId, messageId.body.code);
      }
      DispatcherDefault.dispatch({ type: "MESSAGE_SEND_FAILED", messageId: messageId.body.id, channelId });
      throw messageId;
    });
  },
  sendPollMessage(id, poll, arg2) {
    let obj = arg2;
    if (arg2 === undefined) {
      obj = {};
    }
    const obj2 = {};
    const merged = Object.assign(obj);
    obj2.poll = poll;
    obj2.location = constants10.POLL_CREATION;
    return obj17._sendMessage(id, { content: "", tts: false, validNonShortcutEmojis: [], invalidEmojis: [] }, obj2);
  },
  validateMessage(invalidEmojis, currentUser, channelId) {
    if (invalidEmojis.some((animated) => animated.animated)) {
      if (!obj.canUseAnimatedEmojis(currentUser)) {
        const intl = util.intl;
        let stringResult = intl.string(util.t["V5/GgC"]);
        let str = "INVALID_ANIMATED_EMOJI_BODY";
      }
      const obj2 = { errorMessage: stringResult, errorMessageName: str };
      return obj2;
    }
    const intl2 = util.intl;
    stringResult = intl2.string(util.t["Q87rI/"]);
    str = "INVALID_EXTERNAL_EMOJI_BODY";
  },
  _sendMessage(arg0, nonce, arg2) {
    closure_0 = arg0;
    closure_2 = arg2;
    return (async () => {
      if (c9 === 2) {
        c9 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          c9 = 2;
          if (0 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else {
              let message_id = tmp3;
              closure_132_0 = undefined;
              closure_132_1 = undefined;
              closure_132_2 = undefined;
              closure_132_3 = undefined;
              closure_132_4 = undefined;
              closure_132_5 = undefined;
              closure_132_6 = undefined;
              closure_132_7 = undefined;
              closure_132_8 = undefined;
              closure_132_9 = undefined;
              closure_132_10 = undefined;
              closure_132_11 = undefined;
              closure_132_12 = undefined;
              closure_132_13 = undefined;
              closure_132_14 = undefined;
              closure_132_15 = undefined;
              let uploader;
              closure_132_17 = undefined;
              closure_132_18 = undefined;
              let attachments2;
              closure_132_20 = undefined;
              let file;
              let code;
              let reason;
              let responseBody;
              closure_132_25 = undefined;
              const promise = nonce(publish[62])(channelId);
              if (null != promise) {
                logger.info("Converting channel to a private channel");
                c9 = 3;
                let obj5 = {
                  value: promise.then((result) => {
                              logger.info("Finished converting channel to a private channel");
                              return closure_2_56._sendMessage(result, closure_1_1, guildId);
                            }),
                  done: true
                };
                return obj5;
              } else {
                const content = nonce.content;
                closure_132_0 = content;
                ({ invalidEmojis, validNonShortcutEmojis: closure_132_1, tts } = nonce);
                let tmp75 = undefined !== tts;
                if (tmp75) {
                  tmp75 = tts;
                }
                const activityAction = guildId.activityAction;
                const _location = guildId.location;
                closure_132_2 = _location;
                closure_132_3 = guildId.inviteAnalyticsMetadata;
                const stickerIds = guildId.stickerIds;
                closure_132_4 = stickerIds;
                const messageReference = guildId.messageReference;
                closure_132_5 = messageReference;
                const allowedMentions = guildId.allowedMentions;
                let poll = guildId.poll;
                closure_132_6 = poll;
                const sharedCustomTheme = guildId.sharedCustomTheme;
                const contentInventoryEntry = guildId.contentInventoryEntry;
                closure_132_7 = contentInventoryEntry;
                let attachments = guildId.attachments;
                const attachmentsToUpload = guildId.attachmentsToUpload;
                closure_132_8 = attachmentsToUpload;
                closure_132_9 = guildId.onAttachmentUploadError;
                const announcementSendOptions = guildId.announcementSendOptions;
                const checkpointCardType = guildId.checkpointCardType;
                const mediaMention = guildId.mediaMention;
                const scheduledTimestamp = guildId.scheduledTimestamp;
                closure_132_10 = scheduledTimestamp;
                const flags = guildId.flags;
                channelId = flags;
                if (flags == null) {
                  channelId = 0;
                }
                const tmp97 = tmp5(nonce(publish[67])(content), 2);
                let addFlagResult = channelId;
                let tmp100 = content;
                if (tmp97[0]) {
                  closure_132_0 = tmp98;
                  addFlagResult = channelId(publish[68]).addFlag(tmp93, constants.SUPPRESS_NOTIFICATIONS);
                  tmp100 = tmp98;
                  let obj13 = channelId(publish[68]);
                }
                channel = channel.getChannel(channelId);
                let guild_id;
                if (channel != null) {
                  guild_id = channel.guild_id;
                }
                guild = guild.getGuild(guild_id);
                let addFlagResult1 = addFlagResult;
                if (obj14.canSendGuildOfficialMessages(guild, channel, "_sendMessage")) {
                  addFlagResult1 = channelId(publish[68]).addFlag(addFlagResult, constants.IS_GUILD_OFFICIAL);
                  let obj15 = channelId(publish[68]);
                }
                closure_132_11 = false;
                const messageReference2 = guildId.messageReference;
                let type;
                if (messageReference2 != null) {
                  type = messageReference2.type;
                }
                closure_132_12 = tmp119;
                if ("" === tmp100) {
                  if (null == activityAction) {
                    if (null == stickerIds) {
                      if (null == poll) {
                        if (null == sharedCustomTheme) {
                          if (null == contentInventoryEntry) {
                            if (!tmp119) {
                              if (null == attachments) {
                                if (null == checkpointCardType) {
                                  if (null == tmp218.components) {
                                    if (null != attachmentsToUpload) {
                                      if (attachmentsToUpload.length > 0) {
                                        closure_132_11 = true;
                                      }
                                    }
                                    c9 = 3;
                                    let obj7 = { value: Promise.resolve(), done: true };
                                    return obj7;
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                if (null != messageReference) {
                  let DEFAULT = constants2.REPLY;
                } else {
                  DEFAULT = constants2.DEFAULT;
                }
                closure_132_13 = DEFAULT;
                nonce = guildId.nonce;
                if (nonce == null) {
                  nonce = channelId(publish[50]).createNonce();
                  obj17 = channelId(publish[50]);
                }
                closure_132_14 = nonce;
                closure_132_15 = nonce;
                let obj9 = { channelId, content: tmp100, tts: tmp75, type: DEFAULT, messageReference, allowedMentions, flags: null, nonce: null, poll: null, sharedCustomTheme: null, mediaMention: null };
                let tmp130;
                obj14 = channelId(publish[69]);
                tmp93 = channelId;
                if (0 !== addFlagResult1) {
                  tmp130 = addFlagResult1;
                }
                obj9.flags = tmp130;
                obj9.nonce = nonce;
                const tmp128 = nonce(publish[48]);
                obj9.poll = channelId(publish[70]).createPollServerDataFromCreateRequest(poll);
                obj9.sharedCustomTheme = sharedCustomTheme;
                obj9.mediaMention = mediaMention;
                const tmp128Result = tmp128(obj9);
                let tmp135 = false !== guildId.eagerDispatch;
                if (tmp135) {
                  tmp135 = null == scheduledTimestamp;
                }
                if (tmp135) {
                  let result = channelId(publish[71]).updateComboOnMessageSend(channelId, tmp128Result.id);
                  if (null != stickerIds) {
                    const mapped = stickerIds.map((item) => messageId.getStickerById(item));
                    tmp128Result.sticker_items = mapped.filter((item) => null != item);
                  }
                  obj17.receiveMessage(channelId, tmp128Result, true, guildId);
                  let obj20 = channelId(publish[71]);
                }
                if (!c52) {
                  if (null != invalidEmojis) {
                    if (invalidEmojis.length > 0) {
                      c52 = true;
                      const validateMessageResult = obj17.validateMessage(invalidEmojis, currentUser.getCurrentUser(), channelId);
                      obj17.sendBotMessage(channelId, validateMessageResult.errorMessage, validateMessageResult.errorMessageName);
                    }
                  }
                }
                if (null != announcementSendOptions) {
                  let SEND = channelId(publish[72]).MessageDataType.SEND_ANNOUNCEMENT;
                } else {
                  SEND = channelId(publish[72]).MessageDataType.SEND;
                }
                let obj11 = { type: SEND, message: null };
                let obj12 = { channelId, content: tmp100, nonce, tts: tmp75, message_reference: messageReference, allowed_mentions: allowedMentions, flags: addFlagResult1, analyticsLocation: _location };
                obj11.message = obj12;
                closure_132_17 = obj11;
                if (null != nonce.components) {
                  obj11.message.components = tmp218.components;
                }
                if (null != announcementSendOptions) {
                  ({ createThread: obj21.message.create_thread, threadName: obj21.message.title, publish } = announcementSendOptions);
                  if (publish == null) {
                    publish = false;
                  }
                  obj11.message.publish = publish;
                }
                if (null != activityAction) {
                  let guild_id1;
                  if (channel != null) {
                    guild_id1 = channel.guild_id;
                  }
                  guildId = guild_id1;
                  if (guild_id1 == null) {
                    guildId = "";
                  }
                  let obj16 = { guildId, location: "MessageActionCreators.sendMessage" };
                  if (!obj35.getConfig(obj16).enabled) {
                    let activity1;
                    if (activityAction != null) {
                      activity1 = activityAction.activity;
                    }
                    if (null == activity1) {
                      let _Error = Error;
                      const error = new Error("Activity is required unless it is a non-game stream request.");
                      c9 = 3;
                      let obj18 = { value: Promise.reject(error), done: true };
                      return obj18;
                    }
                  }
                  let session_id;
                  if (activityAction != null) {
                    const activity = activityAction.activity;
                    if (activity != null) {
                      session_id = activity.session_id;
                    }
                  }
                  let sessionId = session_id;
                  if (activityAction.type !== constants4.JOIN_REQUEST) {
                    if (activityAction.type !== tmp168.STREAM_REQUEST) {
                      sessionId = session_id;
                      if (null == session_id) {
                        sessionId = sessionId.getSessionId();
                      }
                    } else {
                      sessionId = session_id;
                    }
                  }
                  if (null != sessionId) {
                    let obj22 = { type: activityAction.type, session_id: sessionId, target_user_id: null };
                    ({ targetUserId: obj36.target_user_id, activity: activity2 } = activityAction);
                    let party;
                    if (activity2 != null) {
                      party = activity2.party;
                    }
                    let tmp172 = null != party;
                    if (tmp172) {
                      tmp172 = null != activity2.party.id;
                    }
                    if (tmp172) {
                      obj22.party_id = activity2.party.id;
                    }
                    application_id = undefined;
                    if (activity2 != null) {
                      application_id = activity2.application_id;
                    }
                    obj11.message.application_id = application_id;
                    obj11.message.activity = obj22;
                  }
                  obj35 = nonce(publish[73]);
                }
                if (null != poll) {
                  obj11.message.poll = poll;
                }
                if (null != sharedCustomTheme) {
                  obj11.message.shared_client_theme = sharedCustomTheme;
                }
                if (null != stickerIds) {
                  obj11.message.sticker_ids = stickerIds;
                }
                if (enabled.isEnabled()) {
                  obj11.message.has_poggermode_enabled = true;
                }
                if (null != checkpointCardType) {
                  obj11.message.checkpoint_card_type = checkpointCardType;
                }
                if (null != contentInventoryEntry) {
                  obj11.message.content_inventory_entry = contentInventoryEntry;
                }
                if (null != mediaMention) {
                  obj11.message.media_mention = mediaMention;
                }
                let tmp175 = null != attachments;
                if (tmp175) {
                  tmp175 = attachments.length > 0;
                }
                if (tmp175) {
                  obj11.message.attachments = attachments;
                }
                if (null != attachmentsToUpload) {
                  if (attachmentsToUpload.length > 0) {
                    c7 = 1;
                    let obj23 = { channelId, nonce: tmp125, items: attachmentsToUpload, pendingUploadId: guildId.pendingUploadId, message: tmp128Result, shouldUploadFailureSendNotification: null };
                    const doNotNotifyOnError = guildId.doNotNotifyOnError;
                    obj23.shouldUploadFailureSendNotification = !doNotNotifyOnError;
                    c8 = 2;
                    c9 = 1;
                    let obj24 = { value: channelId(publish[74]).uploadMessageAttachments(obj23), done: false };
                    return obj24;
                  }
                }
                let obj19 = channelId(publish[70]);
              }
            }
          } else if (1 === tmp8) {
            c7 = 0;
            closure_132_20 = poll;
            file = closure_132_20.file;
            code = closure_132_20.code;
            reason = closure_132_20.reason;
            responseBody = closure_132_20.responseBody;
            let obj25 = { fileItems: file.items, failureCode: code, errorMessage: null };
            let msg;
            if (reason != null) {
              msg = reason.msg;
            }
            obj25.errorMessage = msg;
            let result1 = channelId(publish[75]).logMessageSendFailure(obj25);
            if (closure_132_9 != null) {
              tmp68(file, code, reason, responseBody);
            }
            c9 = 3;
            let obj27 = { value: undefined, done: true };
            return obj27;
          } else if (2 === tmp8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 0;
              c9 = 3;
              let obj28 = { value, done: true };
              return obj28;
            } else {
              closure_132_18 = value;
              if (null == closure_132_18) {
                c7 = 0;
                c9 = 3;
                return { value: "JSON", done: "+95" };
              } else {
                attachments2 = closure_132_18.attachments;
                uploader = closure_132_18.uploader;
                if (closure_132_11) {
                  c7 = 0;
                  c9 = 3;
                  return { value: "JSON", done: "+95" };
                }
                if (null != attachments2) {
                  closure_132_17.message.attachments = attachments2.map((item, index) => channelId(inviteAnalyticsMetadata[47]).getAttachmentPayload(item, index));
                }
                c7 = 0;
              }
            }
          } else if (3 === tmp8) {
            c7 = 0;
            closure_132_26 = poll;
            if (null != uploader) {
              let obj30 = { type: "UPLOAD_FAIL", channelId: closure_133_0, file: uploader._file, messageId: closure_132_15, noSendFailed: true };
              nonce(publish[43]).dispatch(obj30);
              let obj6 = nonce(publish[43]);
            }
            if (true !== closure_133_2.doNotNotifyOnError) {
              let result2 = channelId(publish[77]).handleScheduleMessageError(closure_132_26);
              let obj8 = channelId(publish[77]);
            }
            throw closure_132_26;
          } else if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 0;
            c9 = 3;
            let obj31 = { value, done: true };
            return obj31;
          } else {
            closure_132_25 = value;
            if (null != uploader) {
              let obj32 = { type: "UPLOAD_COMPLETE", channelId: closure_133_0, file: uploader._file, aborted: false };
              nonce(publish[43]).dispatch(obj32);
              let obj = nonce(publish[43]);
            }
            let result3 = channelId(publish[77]).showScheduleMessageSuccessToast(closure_132_10);
            c7 = 0;
            c9 = 3;
            let obj33 = { value: closure_132_25, done: true };
            return obj33;
          }
          if (null != closure_132_10) {
            c7 = 2;
            let obj34 = { channelId: closure_133_0, scheduledTimestamp: closure_132_10, messageSendData: closure_132_17.message };
            c8 = 4;
            c9 = 1;
            const obj58 = { value: channelId(publish[76]).createScheduledMessage(obj34), done: false };
            return obj58;
          } else {
            const promise2 = new Promise((arg0, arg1) => {
              closure_0 = arg0;
              closure_1 = arg1;
              closure_2 = Date.now();
              closure_1(inviteAnalyticsMetadata[72]).length;
              const rounded = Math.floor(10000 * Math.random());
              logger.info("Queueing message to be sent LogId:" + rounded);
              closure_1(inviteAnalyticsMetadata[72]).enqueue(closure_17, (ok) => {
                if (ok.ok) {
                  let str3 = closure_2_2;
                  let tmp75 = null != closure_2_2;
                  if (tmp75) {
                    tmp75 = str3 !== constants5.CHAT_INPUT;
                  }
                  if (tmp75) {
                    tmp75 = str3 !== constants5.GIF_REPLY;
                  }
                  if (tmp75) {
                    tmp75 = str3 !== constants5.STICKER_REPLY;
                  }
                  if (tmp75) {
                    tmp75 = str3 !== constants5.OVERLAY;
                  }
                  if (!tmp75) {
                    let attachments = ok.body.attachments;
                    if (attachments == null) {
                      attachments = [];
                    }
                    let obj4 = { attachments, validNonShortcutEmojis: emojiUsed, hasGifMetadata: null != c2.gifMetadata, hasClipUpload: null, hasStickers: null };
                    let flag3;
                    if (closure_2_8 != null) {
                      flag3 = closure_2_8.some((clip) => null != clip.clip);
                    }
                    if (flag3 == null) {
                      flag3 = false;
                    }
                    obj4.hasClipUpload = flag3;
                    let num4;
                    if (stickerIds != null) {
                      num4 = stickerIds.length;
                    }
                    if (num4 == null) {
                      num4 = 0;
                    }
                    obj4.hasStickers = num4 > 0;
                    let result = closure_0(15528).fireMessageSendSurvey(obj4);
                    const obj15 = closure_0(15528);
                  }
                  id(15522).donateSentMessage(content, channelId);
                  let obj5 = { sendAnalytics: null, poll: null };
                  let obj7 = { duration: tmp, queueSize: length };
                  obj5.sendAnalytics = obj7;
                  obj5.poll = poll;
                  obj17.receiveMessage(channelId, ok.body, true, obj5);
                  const obj18 = id(15522);
                  request = request.getRequest(id(11).cast(channelId));
                  if (null != request) {
                    ({ guildId, userId, applicationStatus } = request);
                    let obj9 = { guildId, channelId, messageId: ok.body.id, joinRequestStatus: applicationStatus, joinRequestUserId: userId };
                    let result1 = closure_0(6723).trackMemberApplicationInterviewMessage(obj9);
                    let obj22 = closure_0(6723);
                  }
                  let result2 = MessageRoundtripTrackerStore.recordMessageSendApiResponse(closure_2_14);
                  if (closure_2_13 === constants3.REPLY) {
                    const id2 = ok.body.id;
                    if (message_id != null) {
                      message_id = message_id.message_id;
                    }
                    pendingReplyActionSource = pendingReplyActionSource.getPendingReplyActionSource(channelId);
                    if ("message_swipe" === pendingReplyActionSource) {
                      let message = null;
                      if (null != message_id) {
                        message = MessageStore.getMessage(channelId, message_id);
                      }
                      channel = ChannelStore.getChannel(channelId);
                      currentUser = authStore.getCurrentUser();
                      const obj11 = { message_id: id2, channel_id: channelId, guild_id: null, swipe_action: "reply", is_own_message: null };
                      let guild_id;
                      if (channel != null) {
                        guild_id = channel.guild_id;
                      }
                      obj11.guild_id = guild_id;
                      let tmp134 = null != currentUser;
                      if (tmp134) {
                        let id1;
                        if (message != null) {
                          id1 = message.author.id;
                        }
                        tmp134 = currentUser.id === id1;
                      }
                      obj11.is_own_message = tmp134;
                      id(1259).track(constants2.MESSAGE_SWIPE_ACTION_SENT, obj11);
                      const obj26 = id(1259);
                    } else if ("message_shortcut" === pendingReplyActionSource) {
                      const channel1 = ChannelStore.getChannel(channelId);
                      const obj13 = { message_id: id2, channel_id: channelId, guild_id: null, original_message_id: null, action: "reply" };
                      let guild_id1;
                      if (channel1 != null) {
                        guild_id1 = channel1.guild_id;
                      }
                      obj13.guild_id = guild_id1;
                      obj13.original_message_id = message_id;
                      const obj44 = id(1259);
                      let guild_id2;
                      if (channel1 != null) {
                        guild_id2 = channel1.guild_id;
                      }
                      let merged = Object.assign(closure_0(5687).collectGuildAnalyticsMetadata(guild_id2));
                      const obj24 = closure_0(5687);
                      let merged1 = Object.assign(closure_0(5687).collectChannelAnalyticsMetadata(channel1));
                      obj44.track(constants2.MESSAGE_SHORTCUT_ACTION_SENT, obj13);
                      const obj25 = closure_0(5687);
                    }
                  }
                  const obj21 = id(11);
                  const obj16 = { type: "SLOWMODE_RESET_COOLDOWN", slowmodeType: SlowmodeType.SendMessage, channelId };
                  id(572).dispatch(obj16);
                  const obj28 = id(572);
                  const obj19 = { type: "EMOJI_TRACK_USAGE", emojiUsed };
                  id(572).dispatch(obj19);
                  const obj30 = id(572);
                  const obj20 = { type: "STICKER_TRACK_USAGE", stickerIds };
                  id(572).dispatch(obj20);
                  const obj32 = id(572);
                  const obj23 = { type: "LOCAL_MESSAGE_CREATE", message: null };
                  const obj27 = { channel_id: channelId, author: authStore.getCurrentUser() };
                  obj23.message = obj27;
                  id(572).dispatch(obj23);
                  const obj29 = { content, channelId, messageId: ok.body.id, location: null, inviteAnalyticsMetadata: null };
                  let str5 = str3;
                  if (str3 == null) {
                    str5 = "chat_input";
                  }
                  obj29.location = str5;
                  obj29.inviteAnalyticsMetadata = inviteAnalyticsMetadata;
                  ({ channelId: closure_0, messageId: id, location: attachments1, inviteAnalyticsMetadata: channel3, overrideProperties, content } = obj29);
                  if (overrideProperties === undefined) {
                    overrideProperties = {};
                  }
                  const id3 = id.getId();
                  const obj34 = id(572);
                  const item = id(5925)(content).forEach((url) => {
                    ({ type, code } = url);
                    if (obj.isApplicationCodedLink(type)) {
                      const applicationCodedLinkData = channel_id(length[30]).getApplicationCodedLinkData(type, code, url.url);
                      if (null != applicationCodedLinkData) {
                        ({ applicationId, type: type2 } = applicationCodedLinkData);
                        if (channel_id(length[31]).CodedLinkType.APP_DIRECTORY_PROFILE === type2) {
                          const result = channel_id(length[32]).trackAppDirectoryProfileEmbed(applicationId);
                          const tmpResult11 = channel_id(length[32]);
                          const result1 = channel_id(length[33]).trackAppEmbedLinkSent(code, constants2.APP_DISCOVERY, closure_5);
                          const tmpResult12 = channel_id(length[33]);
                        } else if (channel_id(length[31]).CodedLinkType.APP_DIRECTORY_STOREFRONT === type2) {
                          const result2 = channel_id(length[32]).trackAppDirectoryProfileEmbed(applicationId, "storefront");
                          const tmpResult13 = channel_id(length[32]);
                        } else if (channel_id(length[31]).CodedLinkType.APP_DIRECTORY_STOREFRONT_SKU === type2) {
                          const result3 = channel_id(length[32]).trackAppDirectoryProfileEmbed(applicationId, "storefront_sku");
                          const tmpResult14 = channel_id(length[32]);
                        } else if (channel_id(length[31]).CodedLinkType.ACTIVITY_BOOKMARK === type2) {
                          const params = applicationCodedLinkData.params;
                          const tmpResult15 = channel_id(length[33]);
                          const ACTIVITY = constants2.ACTIVITY;
                          let referrerId = params.referrerId;
                          if (referrerId == null) {
                            referrerId = closure_5;
                          }
                          const result4 = tmpResult15.trackAppEmbedLinkSent(applicationId, ACTIVITY, referrerId, params.customId);
                        } else if (channel_id(length[31]).CodedLinkType.APP_OAUTH2_LINK === type2) {
                          const result5 = channel_id(length[33]).trackAppEmbedLinkSent(applicationId, constants2.OAUTH, closure_5);
                          const tmpResult16 = channel_id(length[33]);
                          const obj3 = { application_id: applicationId };
                          id(length[34]).trackWithMetadata(closure_2_28.APP_OAUTH2_LINK_EMBED_URL_SENT, obj3);
                          const obj22 = id(length[34]);
                        }
                      }
                      const tmpResult = channel_id(length[30]);
                    } else if (channel_id(length[31]).CodedLinkType.INVITE === type) {
                      const obj5 = { inviteKey: code, channelId: channel_id, messageId: id, location: attachments1, inviteAnalyticsMetadata: channel3, overrideProperties };
                      closure_2_54(obj5);
                    } else if (channel_id(length[31]).CodedLinkType.TEMPLATE === type) {
                      guildTemplate = guildTemplate.getGuildTemplate(code);
                      if (null != guildTemplate) {
                        if (guildTemplate.state !== constants3.RESOLVING) {
                          const obj6 = { guild_template_code: code, guild_template_name: null, guild_template_description: null, guild_template_guild_id: null };
                          ({ name: obj13.guild_template_name, description: obj13.guild_template_description, sourceGuildId: obj13.guild_template_guild_id } = guildTemplate);
                          id(length[34]).trackWithMetadata(closure_2_28.GUILD_TEMPLATE_LINK_SENT, obj6);
                          const obj12 = id(length[34]);
                        }
                      }
                    } else if (channel_id(length[31]).CodedLinkType.BUILD_OVERRIDE !== type) {
                      if (channel_id(length[31]).CodedLinkType.EXPERIMENT !== type) {
                        if (channel_id(length[31]).CodedLinkType.MANUAL_BUILD_OVERRIDE !== type) {
                          if (channel_id(length[31]).CodedLinkType.EVENT !== type) {
                            if (channel_id(length[31]).CodedLinkType.CHANNEL_LINK !== type) {
                              if (channel_id(length[31]).CodedLinkType.EMBEDDED_ACTIVITY_INVITE === type) {
                                const result6 = channel_id(length[33]).trackAppEmbedLinkSent(code, constants2.ACTIVITY_INVITE, closure_5);
                                const tmpResult17 = channel_id(length[33]);
                              } else if (channel_id(length[31]).CodedLinkType.GUILD_PRODUCT !== type) {
                                if (channel_id(length[31]).CodedLinkType.SERVER_SHOP !== type) {
                                  if (channel_id(length[31]).CodedLinkType.SOCIAL_LAYER_STOREFRONT !== type) {
                                    if (channel_id(length[31]).CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP !== type) {
                                      if (channel_id(length[31]).CodedLinkType.QUESTS_EMBED === type) {
                                        const adMetadataSealed = channel_id(length[35]).getAdMetadataSealed(channel_id(length[36]).QuestContent.QUESTS_EMBED);
                                        const tmpResult18 = channel_id(length[35]);
                                        let adTrafficMetadataSealed = channel_id(length[35]).getAdTrafficMetadataSealed(channel_id(length[36]).QuestContent.QUESTS_EMBED, code);
                                        const tmpResult19 = channel_id(length[35]);
                                        const obj7 = { questId: code, event: closure_2_28.QUEST_LINK_SHARED, properties: null, trackGuildAndChannelMetadata: true, sourceQuestContent: null };
                                        let tmp17 = null;
                                        if (null != adMetadataSealed) {
                                          tmp17 = adMetadataSealed;
                                        }
                                        const obj8 = { metadata_sealed: tmp17, traffic_metadata_sealed: null };
                                        if (adTrafficMetadataSealed == null) {
                                          adTrafficMetadataSealed = null;
                                        }
                                        obj8.traffic_metadata_sealed = adTrafficMetadataSealed;
                                        obj7.properties = obj8;
                                        obj7.sourceQuestContent = channel_id(length[36]).QuestContent.QUESTS_EMBED;
                                        channel_id(length[37]).trackQuestEvent(obj7);
                                        const tmpResult20 = channel_id(length[37]);
                                      } else if (channel_id(length[31]).CodedLinkType.GAME_PROFILE === type) {
                                        const obj9 = { game_id: code };
                                        id(length[38]).track(closure_2_28.GAME_PROFILE_LINK_EMBED_SENT, obj9);
                                        const obj4 = id(length[38]);
                                      } else if (channel_id(length[31]).CodedLinkType.USER_PROFILE === type) {
                                        const obj10 = { linked_user_id: code, channel_id, message_id: id, location: attachments1, is_own_profile: code === closure_5 };
                                        id(length[34]).trackWithMetadata(closure_2_28.USER_PROFILE_LINK_EMBED_SENT, obj10);
                                        const obj2 = id(length[34]);
                                      } else if (channel_id(length[31]).CodedLinkType.COLLECTIBLES_SHOP !== type) {
                                        if (channel_id(length[31]).CodedLinkType.GAME_SERVER_SHARE !== type) {
                                          if (channel_id(length[31]).CodedLinkType.GAME_ORGANIZATION_INVITE !== type) {
                                            if (channel_id(length[31]).CodedLinkType.CONJURE_PROJECT !== type) {
                                              if (channel_id(length[31]).CodedLinkType.USER_WISHLIST !== type) {
                                                const _Error = Error;
                                                const _HermesInternal = HermesInternal;
                                                throw Error("Unknown coded link type: " + type);
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                    obj = channel_id(length[30]);
                  });
                  let str6 = str3;
                  if (str3 == null) {
                    str6 = "chat_input";
                  }
                  closure_0 = channelId;
                  id = ok.body.id;
                  attachments1 = str6;
                  channel3 = c2.isGiftLinkSentOnBehalfOfUser;
                  const arr3 = id(5925)(content);
                  const obj38 = closure_0(6055);
                  const item1 = closure_0(6055).findGiftCodes(content).forEach((gift_code) => {
                    channel = channel.getChannel(closure_0);
                    if (null != channel) {
                      const obj = { location: attachments1, gift_code, guild_id: channel.getGuildId(), channel_id: null, channel_type: null, message_id: null, automatic_send: null };
                      ({ id: obj3.channel_id, type: obj3.channel_type } = channel);
                      obj.message_id = id;
                      obj.automatic_send = channel3;
                      id(length[34]).trackWithMetadata(closure_2_28.GIFT_CODE_SENT, obj);
                      const obj2 = id(length[34]);
                    }
                  });
                  if (null != c2.gifMetadata) {
                    if (str3 == null) {
                      str3 = "chat_input";
                    }
                    const channel2 = ChannelStore.getChannel(channelId);
                    if (null != channel2) {
                      const obj31 = { location: str3, message_id: ok.body.id, gif_provider: null, load_id: null, source_object: null, gif_url: null, gif_id: null };
                      ({ gif_provider: obj47.gif_provider, load_id: obj47.load_id, source_object: obj47.source_object, gif_url: obj47.gif_url, gif_id: obj47.gif_id } = c2.gifMetadata);
                      const obj46 = id(1259);
                      const merged2 = Object.assign(closure_0(5687).collectGuildAnalyticsMetadata(channel2.getGuildId()));
                      const obj48 = closure_0(5687);
                      const merged3 = Object.assign(closure_0(5687).collectChannelAnalyticsMetadata(channel2));
                      obj46.track(constants2.MESSAGE_SENT_WITH_GIF, obj31);
                      const obj49 = closure_0(5687);
                    }
                  }
                  id = ok.body.id;
                  attachments1 = ok.body.attachments;
                  if (attachments1 == null) {
                    attachments1 = [];
                  }
                  items = closure_2_8;
                  if (closure_2_8 == null) {
                    items = [];
                  }
                  closure_0 = channelId;
                  if (items.some((clip) => {
                    clip = clip.clip;
                    let clipMethod;
                    if (clip != null) {
                      clipMethod = clip.clipMethod;
                    }
                    return "manual" === clipMethod;
                  })) {
                    claimClipMessageNotice("manual_sent", id);
                  }
                  const flatMapResult = items.flatMap((clip) => {
                    clip = clip.clip;
                    if (null != clip) {
                      items = [clip.id];
                      let items1 = items;
                    } else {
                      items1 = [];
                    }
                    return items1;
                  });
                  if (flatMapResult.length > 0) {
                    const obj33 = { type: "CLIPS_POSTED", clipIds: flatMapResult };
                    id(572).dispatch(obj33);
                    const obj40 = id(572);
                  }
                  if (attachments1.length === items.length) {
                    channel3 = ChannelStore.getChannel(channelId);
                    if (null != channel3) {
                      overrideProperties = messageByReference.getMessageByReference(tmp169);
                      const item2 = items.forEach((clip, index) => {
                        clip = clip.clip;
                        if (null != clip) {
                          let someResult = overrideProperties.state === constants.LOADED;
                          if (someResult) {
                            const attachments = overrideProperties.message.attachments;
                            someResult = attachments.some(/* F148993 */ function() { ... });
                          }
                          const obj5 = {};
                          const obj = id(length[38]);
                          const merged = Object.assign(attachments1(length[44]).getClipBaseProperties(clip));
                          const obj3 = attachments1(length[44]);
                          const merged1 = Object.assign(attachments1(length[44]).getClipContextProperties());
                          obj5.channel_id = channel_id;
                          obj5.guild_id = channel3.getGuildId();
                          obj5.channel_type = channel3.type;
                          ({ applicationId: obj2.application_id, id: obj2.clip_uuid, remoteClipId: obj2.remote_clip_id } = clip);
                          obj5.message_id = id;
                          obj5.attachment_id = attachments1[index].id;
                          obj5.is_distributed_clip_reply = someResult;
                          obj.track(closure_2_28.CLIP_SHARED, obj5);
                          const obj4 = attachments1(length[44]);
                        }
                      });
                    }
                  }
                  if (null != closure_2_16) {
                    const obj35 = { type: "UPLOAD_COMPLETE", channelId, file: closure_2_16._file, aborted: false };
                    id(572).dispatch(obj35);
                    const obj42 = id(572);
                  }
                  closure_0(ok);
                  const findGiftCodesResult = closure_0(6055).findGiftCodes(content);
                  tmp169 = message_id;
                } else {
                  let obj = { hasErr: ok.hasErr, status: null, code: null, error: null };
                  let status;
                  if (!ok.hasErr) {
                    status = ok.status;
                  }
                  obj.status = status;
                  let tmp4;
                  if (!ok.hasErr) {
                    const body = ok.body;
                    let code;
                    if (body != null) {
                      code = body.code;
                    }
                    tmp4 = code;
                  }
                  obj.code = tmp4;
                  let err;
                  if (ok.hasErr) {
                    err = ok.err;
                  }
                  obj.error = err;
                  logger.log("Failed to send message", obj);
                  if (ok.hasErr) {
                    let flag = false;
                    if ("ABORTED" === ok.err.code) {
                      flag = true;
                    }
                  } else {
                    flag = false;
                    if (ok.status >= 400) {
                      flag = false;
                      if (ok.status < 500) {
                        flag = false;
                        if (ok.body) {
                          if (ok.body.code === constants.SLOWMODE_RATE_LIMITED) {
                            const retry_after = ok.body.retry_after;
                            let tmp26 = null != retry_after;
                            if (tmp26) {
                              tmp26 = retry_after > 0;
                            }
                            flag = false;
                            if (tmp26) {
                              const obj36 = { type: "SLOWMODE_SET_COOLDOWN", channelId, slowmodeType: SlowmodeType.SendMessage, cooldownMs: retry_after * id(1088).Millis.SECOND };
                              id(572).dispatch(obj36);
                              flag = false;
                              let obj6 = id(572);
                            }
                          } else {
                            const AUTOMOD_ERROR_CODES = closure_0(8495).AUTOMOD_ERROR_CODES;
                            if (AUTOMOD_ERROR_CODES.has(ok.body.code)) {
                              const obj37 = { type: "MESSAGE_SEND_FAILED_AUTOMOD", messageData, errorResponseBody: null };
                              const obj39 = { code: ok.body.code, message: ok.body.message };
                              obj37.errorResponseBody = obj39;
                              id(572).dispatch(obj37);
                              flag = false;
                              let obj3 = id(572);
                            } else if (ok.body.code === constants.POGGERMODE_TEMPORARILY_DISABLED) {
                              id(572).dispatch({ type: "POGGERMODE_TEMPORARILY_DISABLED" });
                              flag = false;
                              let obj2 = id(572);
                            } else if (ok.body.code === constants.EXPLICIT_CONTENT) {
                              const EXPLICIT_CONTENT = constants4.EXPLICIT_CONTENT;
                              flag = false;
                            } else {
                              let tmp12 = null != poll || closure_2_12;
                              if (!tmp12) {
                                tmp12 = null != closure_2_7;
                              }
                              flag = false;
                              if (!tmp12) {
                                obj17.sendClydeError(channelId, ok.body.code);
                                flag = false;
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                  if (flag) {
                    if (null != MessageStore.getMessage(channelId, messageId)) {
                      obj17.deleteMessage(channelId, messageId, true);
                    }
                  } else {
                    if (null != closure_2_16) {
                      const obj41 = { type: "UPLOAD_FAIL", channelId, file: closure_2_16._file, messageId, reason: EXPLICIT_CONTENT, noSendFailed: true };
                      id(572).dispatch(obj41);
                      let obj8 = id(572);
                    }
                    let hasErr = ok.hasErr;
                    if (!hasErr) {
                      hasErr = EXPLICIT_CONTENT !== constants4.EXPLICIT_CONTENT;
                    }
                    if (!hasErr) {
                      const body2 = ok.body;
                      let attachments2;
                      if (body2 != null) {
                        attachments2 = body2.attachments;
                      }
                      let result3 = obj17.sendExplicitMediaClydeError(channelId, attachments2, closure_0(8745).TrackMediaRedactionContext.EXPLICIT_MEDIA_MESSAGE_SEND_BLOCKED);
                    }
                    const obj43 = { type: "MESSAGE_SEND_FAILED", messageId, channelId, shouldNotify: !c2.doNotNotifyOnError, reason: EXPLICIT_CONTENT };
                    id(572).dispatch(obj43);
                    let obj10 = id(572);
                    let status1;
                    if (!ok.hasErr) {
                      status1 = ok.status;
                    }
                    const obj45 = { failureCode: status1, errorMessage: null };
                    let message1;
                    if (ok.hasErr) {
                      message1 = ok.err.message;
                    }
                    obj45.errorMessage = message1;
                    let result4 = closure_0(10070).logMessageSendFailure(obj45);
                    let obj12 = closure_0(10070);
                    let result5 = id(6632).cancelPendingSendRequests(channelId);
                    const item3 = result5.forEach((messageId) => {
                      logger.log("Cancelling pending message", messageId.nonce);
                      id(channel3[43]).dispatch({ type: "MESSAGE_SEND_FAILED", messageId: messageId.nonce, channelId: messageId.channelId });
                    });
                    const obj14 = id(6632);
                  }
                  id(ok);
                }
              }, rounded);
            });
            c9 = 3;
            const obj59 = { value: promise2, done: true };
            return obj59;
          }
        } catch (tmp198) {
          poll = tmp198;
          if (tmp4 === c7) {
            c9 = tmp2;
            throw tmp198;
          } else if (tmp === tmp200) {
            c8 = tmp;
          } else {
            c8 = tmp2;
          }
        }
      }
    })();
  },
  startEditMessage(channelId, messageId, content, source) {
    DispatcherDefault.dispatch({ type: "MESSAGE_START_EDIT", channelId, messageId, content, source });
  },
  startEditMessageRecord(id, flags, source) {
    if (obj.hasFlag(flags.flags, closure_1_34.IS_COMPONENTS_V2)) {
      const components = flags.components;
      const found = components.filter((type) => type.type === require("Server").ComponentType.TEXT_DISPLAY);
      if (found.length > 0) {
        const mapped = found.map((content) => content.content);
        const joined = mapped.join("\n");
        const obj3 = { type: "MESSAGE_START_EDIT", channelId: id, messageId: flags.id, content: joined, source };
        DispatcherDefault.dispatch(obj3);
      }
    }
    obj = FlagUtils;
    DispatcherDefault.dispatch({ type: "MESSAGE_START_EDIT", channelId: id, messageId: flags.id, content: flags.content, source });
    const obj4 = { type: "MESSAGE_START_EDIT", channelId: id, messageId: flags.id, content: flags.content, source };
  },
  updateEditMessage(channelId, textValue, richValue) {
    DispatcherDefault.dispatch({ type: "MESSAGE_UPDATE_EDIT", channelId, textValue, richValue });
  },
  endEditMessage(id, response) {
    DispatcherDefault.dispatch({ type: "MESSAGE_END_EDIT", channelId: id, response });
  },
  editMessage(id, id2, parsed) {
    closure_0 = id;
    closure_1 = id2;
    ({ content: importAll, components: dependencyMap } = parsed);
    return (async () => {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp5 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          dependencyMap = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              let obj5 = { value, done: true };
              return obj5;
            } else {
              closure_128_0 = undefined;
              closure_128_1 = undefined;
              let message2;
              closure_128_3 = undefined;
              let allTextDisplayContent;
              let allTextDisplayContent2;
              closure_128_6 = undefined;
              (function tryTrackEditMessageSwipeSend(message_id, channel_id) {
                if ("message_swipe" === editActionSource.getEditActionSource(channel_id)) {
                  channel = channel.getChannel(channel_id);
                  const obj2 = { message_id, channel_id, guild_id: null, swipe_action: "edit", is_own_message: true };
                  let guild_id;
                  if (channel != null) {
                    guild_id = channel.guild_id;
                  }
                  obj2.guild_id = guild_id;
                  messageId(dependencyMap[38]).track(constants2.MESSAGE_SWIPE_ACTION_SENT, obj2);
                  const obj = messageId(dependencyMap[38]);
                }
              })(tmp2, tmp3);
              c2 = 1;
              dependencyMap = 1;
              const obj6 = { value: tmp2(8346).unarchiveThreadIfNecessary(tmp3), done: false };
              return obj6;
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            let obj7 = { value, done: true };
            return obj7;
          } else {
            closure_128_0 = (function getAllowedMentionsForMessageEdit(arg0, arg1) {
              message = closure_1_22.getMessage(arg0, arg1);
              if (null != message) {
                if (message.type === constants4.REPLY) {
                  messageByReference = messageByReference.getMessageByReference(message.messageReference);
                  if (messageByReference.state === constants.LOADED) {
                    const mentions = message.mentions;
                    if (!mentions.includes(messageByReference.message.author.id)) {
                      const obj = { parse: null, replied_user: false };
                      const _Object = Object;
                      obj.parse = Object.values(closure_1_37);
                      return obj;
                    }
                  }
                }
              }
            })(closure_129_0, closure_129_1);
            closure_128_1 = (function getIsCrosspostedForMessageEdit(arg0, arg1) {
              message = closure_1_22.getMessage(arg0, arg1);
              let hasFlagResult = null != message;
              if (hasFlagResult) {
                hasFlagResult = message.hasFlag(constants3.CROSSPOSTED);
              }
              return hasFlagResult;
            })(closure_129_0, closure_129_1);
            message2 = message.getMessage(closure_129_0, closure_129_1);
            closure_128_3 = false;
            if (null != message2) {
              if (!message2.hasFlag(IS_COMPONENTS_V2.IS_COMPONENTS_V2)) {
                closure_128_3 = message2.content !== closure_129_2;
              }
              allTextDisplayContent = tmp3(6239).getAllTextDisplayContent(message2.components);
              let obj = tmp3(6239);
              allTextDisplayContent2 = tmp3(6239).getAllTextDisplayContent(closure_129_3);
              closure_128_3 = allTextDisplayContent !== allTextDisplayContent2;
              let obj2 = tmp3(6239);
            }
            const obj8 = { channelId: closure_129_0, messageId: closure_129_1, content: closure_129_2, isCrossposted: closure_128_1, allowed_mentions: closure_128_0, components: closure_129_3 };
            closure_128_6 = obj8;
            const obj9 = { type: tmp3(6632).MessageDataType.EDIT, message: closure_128_6 };
            tmp2(6632).enqueue(obj9, (hasErr) => {
              hasErr = hasErr.hasErr;
              let hasItem = !hasErr;
              if (!hasErr) {
                const AUTOMOD_ERROR_CODES = channelId(8495).AUTOMOD_ERROR_CODES;
                hasItem = AUTOMOD_ERROR_CODES.has(hasErr.body.code);
              }
              if (hasItem) {
                const obj = { type: channelId(6632).MessageDataType.EDIT, message };
                const obj3 = { type: "MESSAGE_EDIT_FAILED_AUTOMOD", messageData: obj, errorResponseBody: null };
                const obj4 = { code: hasErr.body.code, message: hasErr.body.message };
                obj3.errorResponseBody = obj4;
                messageId(572).dispatch(obj3);
                const obj2 = messageId(572);
              }
              if (hasItem) {
                const AccessibilityAnnouncer3 = channelId(5306).AccessibilityAnnouncer;
                const intl3 = channelId(1114).intl;
                AccessibilityAnnouncer3.announce(intl3.string(channelId(1114).t.Hym4ix));
              } else {
                if (!hasErr.hasErr) {
                  if (hasErr.ok) {
                    const AccessibilityAnnouncer = channelId(5306).AccessibilityAnnouncer;
                    const intl = channelId(1114).intl;
                    AccessibilityAnnouncer.announce(intl.string(channelId(1114).t["0x1HBD"]));
                    if (dependencyMap) {
                      channelId(5666).fireSurveyAction(channelId(5679).SurveyActionTypes.MESSAGE_EDITED);
                      const obj5 = channelId(5666);
                    }
                  }
                }
                const AccessibilityAnnouncer2 = channelId(5306).AccessibilityAnnouncer;
                const intl2 = channelId(1114).intl;
                AccessibilityAnnouncer2.announce(intl2.string(channelId(1114).t.Atp7FP));
              }
              let tmp38;
              if (!hasErr.hasErr) {
                tmp38 = hasErr;
              }
              obj17.endEditMessage(channelId, tmp38);
              obj17.focusMessage({ channelId, messageId });
              const obj7 = { channelId, messageId };
            });
            dependencyMap = 3;
            let obj4 = tmp2(6632);
          }
        } catch (tmp37) {
          dependencyMap = tmp;
          throw tmp37;
        }
      }
    })();
  },
  suppressEmbeds(channel, id) {
    closure_0 = channel;
    closure_1 = id;
    return (async () => {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          dependencyMap = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              let message2;
              c2 = 1;
              dependencyMap = 1;
              const obj5 = { value: tmp5(8346).unarchiveThreadIfNecessary(tmp2), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            message2 = message.getMessage(closure_129_0, closure_129_1);
            if (null != message2) {
              const HTTP = tmp2(1288).HTTP;
              const request = { url: closure_1_29.MESSAGE(closure_129_0, closure_129_1), body: null, oldFormErrors: true, rejectWithError: null };
              const obj6 = { flags: tmp2(1409).setFlag(message2.flags, constants.SUPPRESS_EMBEDS, true) };
              request.body = obj6;
              const obj8 = tmp2(1409);
              request.rejectWithError = tmp2(1288).rejectWithMigratedError();
              HTTP.patch(request);
              const obj9 = tmp2(1288);
            }
            dependencyMap = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp9) {
          dependencyMap = tmp;
          throw tmp9;
        }
      }
    })();
  },
  patchMessageGuildOfficial(id, id2, arg2) {
    closure_0 = id;
    closure_1 = id2;
    closure_2 = arg2;
    return (async () => {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          dependencyMap = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              let message2;
              c2 = 1;
              dependencyMap = 1;
              const obj5 = { value: tmp5(8346).unarchiveThreadIfNecessary(tmp2), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            message2 = message.getMessage(closure_129_0, closure_129_1);
            if (null != message2) {
              const HTTP = tmp2(1288).HTTP;
              const request = { url: closure_1_29.MESSAGE(closure_129_0, closure_129_1), body: null, oldFormErrors: true, rejectWithError: null };
              const obj6 = { flags: tmp2(1409).setFlag(message2.flags, constants.IS_GUILD_OFFICIAL, closure_129_2) };
              request.body = obj6;
              const obj8 = tmp2(1409);
              request.rejectWithError = tmp2(1288).rejectWithMigratedError();
              HTTP.patch(request);
              const obj9 = tmp2(1288);
            }
            dependencyMap = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp9) {
          dependencyMap = tmp;
          throw tmp9;
        }
      }
    })();
  },
  patchMessageAttachments(channel, id, found) {
    closure_0 = channel;
    closure_1 = id;
    closure_2 = found;
    return (async () => {
      await v1(8346).unarchiveThreadIfNecessary(tmp4);
      const HTTP = tmp4(1288).HTTP;
      const request = { url: closure_1_29.MESSAGE(closure_128_0, closure_128_1), body: { attachments: closure_128_2 }, oldFormErrors: true, rejectWithError: tmp4(1288).rejectWithMigratedError() };
      return HTTP.patch(request);
    })();
  },
  deleteMessage(arg0, arg1) {
    closure_0 = arg0;
    closure_1 = arg1;
    let flag = arg2;
    if (arg2 === undefined) {
      flag = false;
    }
    return (async () => {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          dependencyMap = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              id = tmp4;
              channelId = tmp4;
              if (flag) {
                (function dispatchDelete() {
                  const obj = id(572);
                  const obj2 = { type: "MESSAGE_DELETE", id, channelId, local };
                  id(572).dispatch({ type: "MESSAGE_DELETE", id, channelId, local }).then(() => {
                    const AccessibilityAnnouncer = channelId(5306).AccessibilityAnnouncer;
                    const intl = channelId(1114).intl;
                    AccessibilityAnnouncer.announce(intl.string(channelId(1114).t.RYMs7s));
                  });
                })();
                dependencyMap = 3;
              } else {
                c2 = 1;
                dependencyMap = 1;
                const obj5 = { value: id(8346).unarchiveThreadIfNecessary(channelId), done: false };
                return obj5;
              }
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 !== 2) {
            const HTTP = channelId(1288).HTTP;
            const obj6 = { url: closure_1_29.MESSAGE(closure_129_0, closure_129_1), oldFormErrors: true, rejectWithError: channelId(1288).rejectWithMigratedError() };
            const obj7 = channelId(1288);
            HTTP.del(obj6).then(() => {
              const obj = id(572);
              const obj2 = { type: "MESSAGE_DELETE", id, channelId, local };
              id(572).dispatch({ type: "MESSAGE_DELETE", id, channelId, local }).then(() => {
                const AccessibilityAnnouncer = channelId(5306).AccessibilityAnnouncer;
                const intl = channelId(1114).intl;
                AccessibilityAnnouncer.announce(intl.string(channelId(1114).t.RYMs7s));
              });
            });
            const delResult = HTTP.del(obj6);
          }
          dependencyMap = 3;
          let obj = { value, done: true };
          return obj;
        } catch (tmp10) {
          dependencyMap = tmp;
          throw tmp10;
        }
      }
    })();
  },
  dismissAutomatedMessage(message) {
    if (null != message.loggingName) {
      const obj2 = { message_name: message.loggingName, message_author: message.author.username };
      AppAnalyticsUtilsDefault.trackWithMetadata(constants.AUTOMATED_MESSAGE_DISMISSED, obj2);
    }
    const result = PremiumGiftingIntentActionCreators.logGiftIntentMessageDismissed(message.channel_id, message.id);
    this.deleteMessage(message.channel_id, message.id, true);
  },
  revealMessage(id, messageId) {
    DispatcherDefault.dispatch({ type: "MESSAGE_REVEAL", channelId: id, messageId });
  },
  crosspostMessage(channel, id) {
    closure_1 = id;
    return (async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              channel = tmp7;
              closure_128_0 = undefined;
              dependencyMap = 1;
              const HTTP = channel(1288).HTTP;
              const obj5 = { url: closure_1_29.MESSAGE_CROSSPOST(channel, tmp3), oldFormErrors: true, failImmediatelyWhenRateLimited: true, rejectWithError: channel(1288).rejectWithMigratedError() };
              c4 = 2;
              c5 = 1;
              const obj6 = { value: HTTP.post(obj5), done: false };
              return obj6;
            }
          } else if (1 === tmp7) {
            dependencyMap = 0;
            closure_128_1 = closure_2;
            if (429 === closure_128_1.status) {
              const intl2 = channel(1114).intl;
              const obj7 = { retryAfter: null };
              const _Math = Math;
              obj7.retryAfter = Math.floor(closure_128_1.body.retry_after / 60);
              let formatToPlainStringResult = intl2.formatToPlainString(channel(1114).t["77cuqz"], obj7);
            } else {
              const intl = channel(1114).intl;
              formatToPlainStringResult = intl.string(channel(1114).t.z2gyNF);
            }
            closure_128_0 = formatToPlainStringResult;
            const obj8 = { title: null, body: null, confirmText: null };
            const intl3 = channel(1114).intl;
            obj8.title = intl3.string(channel(1114).t.Vd1hs6);
            obj8.body = closure_128_0;
            const intl4 = channel(1114).intl;
            obj8.confirmText = intl4.string(channel(1114).t.BddRzS);
            tmp3(5734).show(obj8);
            c5 = 3;
            const obj4 = tmp3(5734);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 0;
            c5 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            dependencyMap = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          }
        } catch (tmp39) {
          closure_2 = tmp39;
          if (tmp4 === dependencyMap) {
            c5 = tmp2;
            throw tmp39;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  trackInvite
};
const size = fn(2);
let result = size.fileFinishedImporting("actions/MessageActionCreators.tsx");

export default obj17;