// discord_app/modules/messages/native/MessageImpressionAnalyticsHelpers.tsx
import InviteCodeUtils from "../../instant_invite/InviteCodeUtils.tsx";
import CodedLink from "../../coded_links/CodedLink.tsx";
import InviteTypeUtils from "../../instant_invite/InviteTypeUtils.tsx";
import MessageViewTrackingManager from "../MessageViewTrackingManager.tsx";
import getGameOrganizationInviteCtaStateDefault from "../../game_organization_invites/getGameOrganizationInviteCtaState.tsx";
import canGoToGameOrganizationGuildDefault from "../../game_organization_invites/canGoToGameOrganizationGuild.tsx";
import isGameOrganizationFullDefault from "../../game_organizations/isGameOrganizationFull.tsx";
import getGameOrganizationCharacterModeNameDefault from "../../game_organizations/getGameOrganizationCharacterModeName.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GameOrganizationInviteStore from "../../game_organization_invites/GameOrganizationInviteStore.tsx";
import GameOrganizationApplicationConfigStore from "../../game_organizations/GameOrganizationApplicationConfigStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import InviteStore from "../../../stores/InviteStore.tsx";
import SortedVoiceStateStore from "../../../stores/views/SortedVoiceStateStore.tsx";

const require = globalThis.__r;
const MessageViewTrackingManagerDefault = MessageViewTrackingManager;

require = fn;
function shouldTrackVoiceInviteEmbed(state) {
  if (state.state !== constants3.RESOLVING) {
    if (state.state !== constants3.EXPIRED) {
      if (state.state !== constants3.BANNED) {
        if (state.state !== constants3.ERROR) {
          if (obj2.getInviteType(state) !== InviteTypes.GUILD) {
            return false;
          } else {
            const guildInviteExtendedType = InviteTypeUtils.getGuildInviteExtendedType(state);
            if (guildInviteExtendedType !== InviteTypeUtils.GuildInviteExtendedType.VOICE_CHANNEL) {
              return false;
            } else {
              const guild = state.guild;
              let id;
              if (guild != null) {
                id = guild.id;
              }
              return null != id;
            }
            const tmp5Result = InviteTypeUtils;
          }
          obj2 = InviteTypeUtils;
        }
      }
    }
  }
  return false;
}
const Constants = fn(1071);
({ ChannelTypes: closure_10, GuildFeatures: closure_11, InviteStates: closure_12, MessageFlags: map1 } = Constants);
const LinkType = fn(12018).LinkType;
let closure_15 = fn(12014).GameOrganizationInviteStates;
const InviteTypes = fn(6037).InviteTypes;
const size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/MessageImpressionAnalyticsHelpers.tsx");

export function useShouldTrackAnnouncementMessageViews(messages) {
  ({ guild, channel } = messages);
  messages = messages.messages;
  const isMessagesReady = messages.isMessagesReady;
  let flag;
  if (guild != null) {
    const features = guild.features;
    if (features != null) {
      flag = features.has(constants2.COMMUNITY);
    }
  }
  if (flag == null) {
    flag = false;
  }
  items = [, , , ,];
  ({ type: arr[0], guild_id: arr[1] } = channel);
  items[2] = flag;
  items[3] = isMessagesReady;
  items[4] = messages;
  return flag.useMemo(() => {
    let tmp = channel.type === constants.GUILD_ANNOUNCEMENT && flag;
    let someResult = isMessagesReady;
    if (isMessagesReady) {
      someResult = messages.some((messageReference) => {
        let hasFlagResult = null != messageReference.messageReference && null != messageReference.webhookId;
        if (hasFlagResult) {
          hasFlagResult = messageReference.hasFlag(constants.IS_CROSSPOST);
        }
        if (hasFlagResult) {
          hasFlagResult = null != guild_id.guild_id;
        }
        return hasFlagResult;
      });
    }
    if (!tmp) {
      tmp = someResult;
    }
    return tmp;
  }, items);
}
export function useShouldTrackRichPresenceInviteEmbedViews(messages) {
  messages = messages.messages;
  const isMessagesReady = messages.isMessagesReady;
  items = [messages, isMessagesReady];
  return noop.useMemo(() => {
    let someResult = isMessagesReady;
    if (isMessagesReady) {
      someResult = messages.some(
        (activity) => null != activity.activity && null != activity.activity.party_id && null != activity.application,
      );
    }
    return someResult;
  }, items);
}
export function handleAnnouncementMessageViewTracking(arr, shouldTrackAnnouncementMessageViews, guildId, channel) {
  _require = guildId;
  importDefault = channel;
  if (shouldTrackAnnouncementMessageViews) {
    if (null != guildId) {
      items = [];
      const item = arr.forEach((message) => {
        message = message.message;
        const messageReference = message.messageReference;
        let guild_id1;
        if (messageReference != null) {
          guild_id1 = messageReference.guild_id;
        }
        let hasFlagResult = null != guild_id1 && null != message.webhookId;
        if (hasFlagResult) {
          hasFlagResult = message.hasFlag(constants4.IS_CROSSPOST);
        }
        if (!message.hasFlag(constants4.EPHEMERAL)) {
          let id = type;
          if (hasFlagResult) {
            if (null != message.messageReference) {
              let id2 = message.messageReference.channel_id;
            }
            if (hasFlagResult) {
              const messageReference2 = message.messageReference;
              let guild_id2;
              if (messageReference2 != null) {
                guild_id2 = messageReference2.guild_id;
              }
              if (null != guild_id2) {
                let guild_id = message.messageReference.guild_id;
              }
              if (!hasFlagResult) {
                const obj = {
                  type: MessageViewTrackingManager.MessageViewTrackingType.ANNOUNCEMENT,
                  messageId: message.id,
                  channelId: null,
                  guildId: null,
                  sourceChannelId: null,
                  sourceGuildId: null,
                };
                id = id.id;
                obj.channelId = id;
                obj.guildId = guildId;
                obj.sourceChannelId = id2;
                obj.sourceGuildId = guild_id;
                message = items.push(obj);
              }
              const message_id = message.messageReference.message_id;
            }
            guild_id = guildId;
          }
          id2 = id.id;
        }
      });
      const result = require("MessageViewTrackingManager").handleMessageListVisibilityChange(
        items,
        require("MessageViewTrackingManager").MessageViewTrackingType.ANNOUNCEMENT,
      );
      let obj = require("MessageViewTrackingManager");
    }
  }
}
export function handleRichPresenceInviteEmbedViewTracking(
  arr,
  shouldTrackRichPresenceInviteEmbedViews,
  guildId,
  channel,
) {
  _require = guildId;
  importDefault = channel;
  if (shouldTrackRichPresenceInviteEmbedViews) {
    items = [];
    const item = arr.forEach((message) => {
      message = message.message;
      let hasFlagResult = message.hasFlag(constants4.EPHEMERAL);
      if (!hasFlagResult) {
        hasFlagResult = null == message.activity;
      }
      if (!hasFlagResult) {
        hasFlagResult = null == message.activity.party_id;
      }
      if (!hasFlagResult) {
        hasFlagResult = null == message.application;
      }
      if (!hasFlagResult) {
        const obj = {
          type: MessageViewTrackingManager.MessageViewTrackingType.APP_EMBED,
          messageId: message.id,
          channelId: id.id,
          guildId,
          applicationId: message.application.id,
          linkType: LinkType.RICH_PRESENCE_INVITE,
        };
        items.push(obj);
      }
    });
    const result = require("MessageViewTrackingManager").handleMessageListVisibilityChange(
      items,
      require("MessageViewTrackingManager").MessageViewTrackingType.APP_EMBED,
    );
    let obj = require("MessageViewTrackingManager");
  }
}
export function useShouldTrackOfficialMessageViews(isMessagesReady) {
  ({ guild, messages } = isMessagesReady);
  isMessagesReady = isMessagesReady.isMessagesReady;
  let isGuildOfficialMessagesEnabled;
  let id;
  if (guild != null) {
    id = guild.id;
  }
  if (id == null) {
    id = null;
  }
  isGuildOfficialMessagesEnabled = messages(isGuildOfficialMessagesEnabled[12]).useIsGuildOfficialMessagesEnabled(
    id,
    "useShouldTrackOfficialMessageViews",
  );
  items = [isGuildOfficialMessagesEnabled, isMessagesReady, messages];
  return noop.useMemo(() => {
    let someResult = isGuildOfficialMessagesEnabled;
    if (isGuildOfficialMessagesEnabled) {
      someResult = isMessagesReady;
    }
    if (someResult) {
      someResult = messages.some((hasFlag) => hasFlag.hasFlag(constants.IS_GUILD_OFFICIAL));
    }
    return someResult;
  }, items);
}
export function handleOfficialMessageViewTracking(arr, shouldTrackOfficialMessageViews, guildId, channel) {
  _require = guildId;
  importDefault = channel;
  if (shouldTrackOfficialMessageViews) {
    if (null != guildId) {
      items = [];
      const item = arr.forEach((message) => {
        message = message.message;
        const hasFlagResult = message.hasFlag(constants4.EPHEMERAL);
        let hasFlagResult1 = !hasFlagResult;
        if (!hasFlagResult) {
          hasFlagResult1 = message.hasFlag(constants4.IS_GUILD_OFFICIAL);
        }
        if (hasFlagResult1) {
          const obj = {
            type: MessageViewTrackingManager.MessageViewTrackingType.OFFICIAL_MESSAGE,
            messageId: message.id,
            channelId: id.id,
            guildId,
          };
          items.push(obj);
        }
      });
      const result = require("MessageViewTrackingManager").handleMessageListVisibilityChange(
        items,
        require("MessageViewTrackingManager").MessageViewTrackingType.OFFICIAL_MESSAGE,
      );
      let obj = require("MessageViewTrackingManager");
    }
  }
}
export function useShouldTrackVoiceInviteEmbedViews(messages) {
  messages = messages.messages;
  const isMessagesReady = messages.isMessagesReady;
  items = [messages, isMessagesReady];
  return noop.useMemo(() => {
    let someResult = isMessagesReady;
    if (isMessagesReady) {
      someResult = messages.some((codedLinks) => {
        codedLinks = codedLinks.codedLinks;
        return codedLinks.some((type) => type.type === closure_1_0(closure_1_2[13]).CodedLinkType.INVITE);
      });
    }
    return someResult;
  }, items);
}
export function handleVoiceInviteEmbedViewTracking(arr, shouldTrackVoiceInviteEmbedViews, guildId, channel) {
  _require = guildId;
  importDefault = channel;
  if (shouldTrackVoiceInviteEmbedViews) {
    items = [];
    const item = arr.forEach((message) => {
      message = message.message;
      if (!message.hasFlag(constants4.EPHEMERAL)) {
        const codedLinks = message.codedLinks;
        const iter = codedLinks[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp6 = nextResult;
          if (nextResult.type === CodedLink.CodedLinkType.INVITE) {
            let invite = InviteStore.getInvite(tmp6.code);
            let tmp34 = invite;
            if (null != invite) {
              if (shouldTrackVoiceInviteEmbed(tmp34)) {
                let channel = tmp34.channel;
                id = undefined;
                if (channel != null) {
                  id = channel.id;
                }
                if (id == null) {
                  id = null;
                }
                let tmp11 = id;
                let guild = tmp34.guild;
                let id1;
                if (guild != null) {
                  id1 = guild.id;
                }
                if (id1 == null) {
                  id1 = null;
                }
                let tmp14 = id1;
                let someResult = null != tmp11;
                if (someResult) {
                  someResult = null != tmp14;
                }
                if (someResult) {
                  let voiceStatesForChannelAlt = SortedVoiceStateStore.getVoiceStatesForChannelAlt(tmp11, tmp14);
                  someResult = voiceStatesForChannelAlt.some((voiceState) => voiceState.voiceState.selfStream);
                }
                let obj = {
                  type: null,
                  messageId: null,
                  channelId: null,
                  guildId: null,
                  inviteCode: null,
                  inviteGuildId: null,
                  inviteChannelId: null,
                  inviteInstanceId: null,
                  hasActiveStream: null,
                };
                let tmp21 = someResult;
                obj.type = MessageViewTrackingManager.MessageViewTrackingType.VOICE_INVITE_EMBED;
                obj.messageId = message.id;
                obj.channelId = id.id;
                obj.guildId = guildId;
                obj.inviteCode = tmp6.code;
                obj.inviteGuildId = tmp14;
                obj.inviteChannelId = tmp11;
                let tmp7Result = InviteCodeUtils;
                let inviteInstanceId = tmp7Result.getInviteInstanceId(tmp6.code, message.id);
                if (inviteInstanceId == null) {
                  inviteInstanceId = null;
                }
                obj.inviteInstanceId = inviteInstanceId;
                obj.hasActiveStream = tmp21;
                let arr = items.push(obj);
              }
            }
          }
          continue;
        }
      }
    });
    const result = require("MessageViewTrackingManager").handleMessageListVisibilityChange(
      items,
      require("MessageViewTrackingManager").MessageViewTrackingType.VOICE_INVITE_EMBED,
    );
    let obj = require("MessageViewTrackingManager");
  }
}
export function handleGameOrganizationInviteEmbedViewTracking(visibleMessages, guildId, channel) {
  _require = guildId;
  importDefault = channel;
  const LinkedGameOrgInvitesExperiment = require("LinkedGameOrgInvitesExperiment").LinkedGameOrgInvitesExperiment;
  if (
    LinkedGameOrgInvitesExperiment.getConfig(
      { location: "mobile_coded_link_embed_impression" },
      { autoTrackExposure: false },
    ).enabled
  ) {
    dependencyMap = AuthenticationStore.getId();
    items = [];
    const item = visibleMessages.forEach((message) => {
      message = message.message;
      const iter = message.getContentMessage().codedLinks[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp2 = nextResult;
        if (nextResult.type === CodedLink.CodedLinkType.GAME_ORGANIZATION_INVITE) {
          let invite = GameOrganizationInviteStore.getInvite(tmp2.code);
          let tmp27 = invite;
          if (null != invite) {
            if (tmp27.state !== constants.RESOLVING) {
              let obj2 = {
                type: MessageViewTrackingManager.MessageViewTrackingType.GAME_ORGANIZATION_INVITE_EMBED,
                messageId: message.id,
                channelId: id.id,
                guildId,
                inviteCode: null,
              };
              obj2.inviteCode = tmp2.code;
              let tmp33 = obj2;
              if (tmp27.state !== tmp29.ERROR) {
                let obj3 = {
                  accepted: null,
                  isInviter: null,
                  canGoToGuild: null,
                  displayNoun: null,
                  isGameOrganizationFull: null,
                };
                obj3.accepted = tmp27.accepted;
                obj3.isInviter = closure_2 === tmp27.inviterId;
                let tmp12 = getGameOrganizationInviteCtaStateDefault;
                let tmp15 = canGoToGameOrganizationGuildDefault;
                obj3.canGoToGuild = tmp15(tmp27, closure_2, null != GuildStore.getGuild(tmp27.guildId));
                obj3.displayNoun = GameOrganizationApplicationConfigStore.getConfig(tmp27.application.id).displayNoun;
                obj3.isGameOrganizationFull = isGameOrganizationFullDefault(tmp27.organization);
                let obj4 = {};
                let tmp12Result = tmp12(obj3);
                let merged = Object.assign(tmp33);
                obj4.applicationId = tmp27.application.id;
                obj4.gameOrganizationId = tmp27.organization.id;
                obj4.linkedGuildId = tmp27.guildId;
                obj4.isInviter = closure_2 === tmp27.inviterId;
                obj4.ctaState = tmp12Result.kind;
                obj4.characterMode = getGameOrganizationCharacterModeNameDefault(tmp27.application.id);
                let arr = items.push(obj4);
              } else {
                let obj = {};
                let merged1 = Object.assign(tmp33);
                obj.errorState = "invalid";
                obj.errorCode = tmp27.error.code;
                obj.statusCode = tmp27.error.status;
                let arr2 = items.push(obj);
              }
            }
          }
        }
        continue;
      }
    });
    const result = MessageViewTrackingManagerDefault.handleMessageListVisibilityChange(
      items,
      tmp(12019).MessageViewTrackingType.GAME_ORGANIZATION_INVITE_EMBED,
    );
  }
  tmp = _require;
}
