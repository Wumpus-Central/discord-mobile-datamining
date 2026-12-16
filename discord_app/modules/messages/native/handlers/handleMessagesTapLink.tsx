// discord_app/modules/messages/native/handlers/handleMessagesTapLink.tsx
import router_utils from "../../../routing/router_utils.tsx";
import KeyboardTypes from "../../../keyboard/native/KeyboardTypes.tsx";
import asyncRequireImpl from "../../../../../_runtime/02126_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import InviteTypeUtils from "../../../instant_invite/InviteTypeUtils.tsx";
import parseURLDefault from "../../../../utils/native/parseURL.tsx";
import MessageActionCreatorsDefault from "../../../../actions/MessageActionCreators.tsx";
import SelectedChannelActionCreatorsDefault from "../../../../actions/SelectedChannelActionCreators.tsx";
import useMessageAuthor from "../../useMessageAuthor.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import MaskedLinkUtils from "../../../../utils/MaskedLinkUtils.tsx";
import GuildRoleSubscriptionSystemMessageUtils from "../../../guild_role_subscriptions/GuildRoleSubscriptionSystemMessageUtils.tsx";
import GameProfileActionCreators from "../../../game_profile/GameProfileActionCreators.native.tsx";
import GameProfileAnalyticUtils from "../../../game_profile/GameProfileAnalyticUtils.tsx";
import showChatGDMCustomizeActionSheetDefault from "../../../group_dm/native/showChatGDMCustomizeActionSheet.tsx";
import isAlertOrActionSheetOpen from "../../../../components_native/chat/isAlertOrActionSheetOpen.tsx";
import MarkupReactLinkUtils from "../../../markup/MarkupReactLinkUtils.tsx";
import handleAcceptEventInstantInviteDefault from "../../../guild_scheduled_events/native/handleAcceptEventInstantInvite.tsx";
import StreamActionCreators from "../../../../actions/StreamActionCreators.tsx";
import openPinnedMessagesDefault from "../openPinnedMessages.tsx";
import GuildAutomodMessageActionCreators from "../../../guild_automod/GuildAutomodMessageActionCreators.tsx";
import ApplicationInteractionInfoUtils from "../../../applications/ApplicationInteractionInfoUtils.tsx";
import showExecutedApplicationCommandPopoutDefault from "../../../application_commands/native/showExecutedApplicationCommandPopout.tsx";
import GuildHighlightsNotificationsActionCreators from "../../../notifications/native/GuildHighlightsNotificationsActionCreators.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";
import GuildAutomodMessageStore from "../../../guild_automod/GuildAutomodMessageStore.tsx";
import SummaryStore from "../../../summaries/SummaryStore.tsx";
import UserRecord from "../../../../records/UserRecord.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import InviteStore from "../../../../stores/InviteStore.tsx";
import MessageStore from "../../../../stores/MessageStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function handleMessagesTapURLLink(data, channelId) {
  let flag = null != data.url;
  if (flag) {
    flag = "" !== data.url;
  }
  if (flag) {
    const node = data.node;
    let flag2 = false;
    if (null != node) {
      flag2 = false;
      if (obj.isLinkTrusted(node)) {
        const payload = parseURLDefault(tmp).payload;
        flag2 = false;
        if (payload.type === constants2.INVITE) {
          flag2 = false;
          if (null != payload.inviteCode) {
            const invite = InviteStore.getInvite(payload.inviteCode);
            let num = null == invite;
            if (!num) {
              num = !InviteTypeUtils.isGuildScheduledEventInviteEmbed(invite);
              const tmp2Result = InviteTypeUtils;
            }
            if (!num) {
              handleAcceptEventInstantInviteDefault(invite);
              num = 0;
            }
            flag2 = !num;
          }
        }
      }
      obj = MarkupReactLinkUtils;
    }
    if (!flag2) {
      const payload2 = parseURLDefault(data.url).payload;
      let flag3 = false;
      if (payload2.type === constants2.GAME_PROFILE) {
        const gameId = payload2.gameId;
        let tmp13;
        if (null != channelId) {
          if (null != data.messageId) {
            const message = MessageStore.getMessage(channelId, data.messageId);
            let id;
            if (message != null) {
              id = message.author.id;
            }
            tmp13 = id;
          }
        }
        const obj2 = {
          gameId,
          source: GameProfileAnalyticUtils.GameProfileSources.Deeplink,
          sourceUserId: tmp13,
          gameProfileModalChecks: null,
        };
        const obj3 = { shouldOpenGameProfile: true, gameId };
        obj2.gameProfileModalChecks = obj3;
        GameProfileActionCreators.default.openGameProfileModal(obj2);
        flag3 = true;
        const _default = GameProfileActionCreators.default;
      }
      flag2 = flag3;
    }
    flag = true;
    if (!flag2) {
      const obj4 = { href: data.url, trusted: null, messageId: null, channelId: null };
      let isLinkTrustedResult = null != data.node;
      if (isLinkTrustedResult) {
        isLinkTrustedResult = MarkupReactLinkUtils.isLinkTrusted(data.node);
        const tmp19Result = MarkupReactLinkUtils;
      }
      obj4.trusted = isLinkTrustedResult;
      obj4.messageId = data.messageId;
      obj4.channelId = channelId;
      MaskedLinkUtils.handleClick(obj4);
      flag = true;
    }
  }
  return flag;
}
let closure_21 = async function _jumpToMessageOrToast() {
  c4 = 0;
  c5 = 0;
  return (async (arg0, value, arg2) => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_3 = tmp4;
            const obj5 = { channelId, messageId, flash: true, returnMessageId };
            c4 = 1;
            c5 = 1;
            const obj6 = { value: MessageActionCreatorsDefault.jumpToMessage(obj5), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          if (false === value) {
            const result = closure_131_0(closure_131_2[42]).presentMessageJumpLoadFailed();
            const obj = closure_131_0(closure_131_2[42]);
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp14) {
        c5 = tmp;
        throw tmp14;
      }
    }
  })();
};
const getSection = fn(10048).getSection;
const Constants = fn(1071);
({ AnalyticsLocations: map1, LinkingTypes: closure_14, Routes: closure_15 } = Constants);
const AppLauncherRouteName = fn(1506).AppLauncherRouteName;
const StaticChannelRoute = fn(5168).StaticChannelRoute;
const NotificationTypes = fn(5982).NotificationTypes;
const constants3 = fn(1113).OpenThreadAnalyticsLocations;
const size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapLink.tsx");

export { handleMessagesTapURLLink };
export function handleMessagesTapLink(tapLinkData) {
  ({ chatInputRef, message, messageChannel } = tapLinkData);
  const data = tapLinkData.tapLinkData.data;
  if (true === tapLinkData.allowWithinModal) {
    let id;
    if (messageChannel != null) {
      id = messageChannel.id;
    }
    if (!handleMessagesTapURLLink(data, id)) {
      if (null != data.action) {
        switch (data.action) {
          case "bindUserMenu":
            ({ userId: obj19.userId, messageChannelId: obj19.channelId, messageId: obj19.messageId } = data);
            showUserProfileActionSheetDefault({ userId: null, channelId: null, messageId: null });
            const obj4 = { userId: null, channelId: null, messageId: null };
            break;
          case "bindGuildMenu":
            if (null != data.messageReference) {
              const guild_id = data.messageReference.guild_id;
              if (null != guild_id) {
                const _HermesInternal = HermesInternal;
                const obj17 = ActionSheetActionCreatorsDefault;
                const obj7 = { guildId: guild_id };
                obj17.openLazy(
                  asyncRequireImpl(9460, dependencyMap.paths),
                  "GuildProfileActionSheet:" + guild_id,
                  obj7,
                );
                const tmp95 = asyncRequireImpl(9460, dependencyMap.paths);
              }
            }
            break;
          case "bindJoinStream":
            const stream = data.stream;
            if (null != stream) {
              const voiceChannel = SelectedChannelActionCreatorsDefault.selectVoiceChannel(stream.channelId);
              const result = StreamActionCreators.watchStreamAndTransitionToStream(stream);
            }
            break;
          case "bindOpenPins":
            openPinnedMessagesDefault(data.messageChannelId, "pinned-message-system-message");
            break;
          case "bindOpenGdmCustomizeActionSheet":
            const obj8 = { channelId: data.messageChannelId };
            showChatGDMCustomizeActionSheetDefault(obj8);
            break;
          case "bindDismissMessage":
            const message3 = data.message;
            let id1;
            if (message3 != null) {
              id1 = message3.id;
            }
            const message1 = GuildAutomodMessageStore.getMessage(id1);
            let isBlockedEdit;
            if (message1 != null) {
              isBlockedEdit = message1.isBlockedEdit;
            }
            if (isBlockedEdit) {
              const message4 = data.message;
              let id2;
              if (message4 != null) {
                id2 = message4.id;
              }
              const result1 = GuildAutomodMessageActionCreators.removeAutomodMessageNotice(id2);
            } else {
              const result2 = MessageActionCreatorsDefault.dismissAutomatedMessage(data.message);
            }
            break;
          case "bindTapUsername":
            const obj9 = { userId: null, channelId: null, messageId: null, sourceAnalyticsLocations: null };
            ({ userId: obj11.userId, messageChannelId: obj11.channelId, messageId: obj11.messageId } = data);
            items = [AnalyticsLocationDefault.USERNAME];
            obj9.sourceAnalyticsLocations = items;
            showUserProfileActionSheetDefault(obj9);
            break;
          case "bindTapCommandName":
            let interaction;
            if (message != null) {
              interaction = message.interaction;
            }
            if (null != interaction) {
              if (null != messageChannel) {
                const user = UserStore.getUser(data.userId);
                if (null != user) {
                  if (obj22.isPrimaryEntryPointCommandMessage(message)) {
                    if (null != message.applicationId) {
                      const channel = ChannelStore.getChannel(data.messageChannelId);
                      if (null != channel) {
                        const obj10 = { channel, type: "channel" };
                        const tmp117 = getSection(obj10, message.applicationId);
                        const descriptor = tmp117.descriptor;
                        let application;
                        if (descriptor != null) {
                          application = descriptor.application;
                        }
                        if (null != application) {
                          if (chatInputRef != null) {
                            const current4 = chatInputRef.current;
                            if (current4 != null) {
                              const obj14 = { type: KeyboardTypes.KeyboardTypes.APP_LAUNCHER, context: null };
                              const obj18 = {
                                initialRouteName: AppLauncherRouteName.APPLICATION_VIEW,
                                initiallyExpanded: true,
                                application: tmp117.descriptor.application,
                                installOnDemand: null,
                              };
                              const isGuildInstalled = tmp117.isGuildInstalled;
                              let tmp64 = !isGuildInstalled;
                              if (!isGuildInstalled) {
                                tmp64 = !tmp117.isUserInstalled;
                              }
                              obj18.installOnDemand = tmp64;
                              obj14.context = obj18;
                              current4.openCustomKeyboard(obj14);
                            }
                          }
                        } else if (chatInputRef != null) {
                          const current3 = chatInputRef.current;
                          if (current3 != null) {
                            const obj21 = { type: KeyboardTypes.KeyboardTypes.APP_LAUNCHER, context: null };
                            const obj23 = {
                              initialRouteName: AppLauncherRouteName.APPLICATION_VIEW,
                              initiallyExpanded: true,
                              applicationId: message.applicationId,
                              installOnDemand: true,
                            };
                            obj21.context = obj23;
                            current3.openCustomKeyboard(obj21);
                          }
                        }
                      }
                    }
                  } else {
                    let author;
                    if (message != null) {
                      author = message.author;
                    }
                    if (null != author) {
                      const obj24 = {
                        author: null,
                        channelId: null,
                        chatInputRef: null,
                        messageId: null,
                        user: null,
                        applicationUser: null,
                        guildId: null,
                        messageType: null,
                      };
                      const tmp112 = showExecutedApplicationCommandPopoutDefault;
                      obj24.author = useMessageAuthor.getUserAuthor(message.interaction.user, messageChannel);
                      obj24.channelId = data.messageChannelId;
                      obj24.chatInputRef = chatInputRef;
                      obj24.messageId = data.messageId;
                      obj24.user = user;
                      let author1;
                      if (message != null) {
                        author1 = message.author;
                      }
                      const tmp1132 = new UserRecord(author1);
                      obj24.applicationUser = tmp1132;
                      const guildId = messageChannel.getGuildId();
                      obj24.guildId = guildId;
                      obj24.messageType = data.messageType;
                      tmp112(obj24);
                      const tmp109Result = useMessageAuthor;
                    }
                  }
                  obj22 = ApplicationInteractionInfoUtils;
                }
              }
            }
            break;
          case "bindTapActivityText":
            const application1 = ApplicationStore.getApplication(data.applicationUserId);
            if (chatInputRef != null) {
              const current2 = chatInputRef.current;
              if (current2 != null) {
                if (null == application1) {
                  const obj25 = { type: KeyboardTypes.KeyboardTypes.APP_LAUNCHER, context: null };
                  const obj26 = {
                    initialRouteName: AppLauncherRouteName.APPLICATION_VIEW,
                    applicationId: data.applicationUserId,
                    initiallyExpanded: true,
                  };
                  obj25.context = obj26;
                  let obj27 = obj25;
                } else {
                  obj27 = { type: KeyboardTypes.KeyboardTypes.APP_LAUNCHER, context: null };
                  const obj28 = {
                    initialRouteName: AppLauncherRouteName.APPLICATION_VIEW,
                    application: application1,
                    initiallyExpanded: true,
                  };
                  obj27.context = obj28;
                }
                current2.openCustomKeyboard(obj27);
              }
            }
            break;
          case "bindOpenThreadChannel":
            const channel1 = ChannelStore.getChannel(data.threadId);
            if (null != channel1) {
              let guild_id1;
              if (channel1 != null) {
                guild_id1 = channel1.guild_id;
              }
              tmp(guild_id1, channel1.id, constants3.EMBED);
            }
            break;
          case "bindJumpToMessage":
            !(function jumpToMessageOrToast() {
              const self = this;
              const apply = closure_1_21.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            })(data.targetChannelId, data.targetMessageId, data.messageId);
            break;
          case "bindOpenRoleSubscriptionOverview":
            router_utils.transitionTo(colors.CHANNEL(data.guildId, StaticChannelRoute.ROLE_SUBSCRIPTIONS));
            const obj6 = GuildRoleSubscriptionSystemMessageUtils;
            const result3 = obj6.trackRoleSubscriptionPurchaseMessageTierClick(
              data.guildId,
              data.channelId,
              data.messageId,
              data.roleSubscriptionListingId,
            );
            break;
          case "bindUserSurvey":
            const channel2 = ChannelStore.getChannel(data.message.channel_id);
            let guild_id2;
            if (channel2 != null) {
              guild_id2 = channel2.guild_id;
            }
            if (null != guild_id2) {
              const notificationType2 = data.notificationType;
              if (NotificationTypes.TRENDING_CONTENT_PUSH === notificationType2) {
                const obj3 = GuildHighlightsNotificationsActionCreators;
                ({ message: message2, notificationType } = data);
                const MESSAGE_EMBED = constants.MESSAGE_EMBED;
                const selectedSummaryResult = SummaryStore.selectedSummary(data.message.channel_id);
                let str2;
                if (selectedSummaryResult != null) {
                  str2 = selectedSummaryResult.id;
                }
                if (str2 == null) {
                  str2 = "unknown";
                }
                const obj29 = { summary_id: str2 };
                const result4 = obj3.openGuildHighlightNotificationForPush(
                  guild_id2,
                  message2,
                  notificationType,
                  MESSAGE_EMBED,
                  obj29,
                );
              } else if (NotificationTypes.TOP_MESSAGE_PUSH === notificationType2) {
                const obj2 = GuildHighlightsNotificationsActionCreators;
                const result5 = obj2.openGuildHighlightNotificationForPush(
                  guild_id2,
                  data.message,
                  data.notificationType,
                  constants.MESSAGE_EMBED,
                );
              } else {
                const tmp104 = asyncRequireImpl(12213, dependencyMap.paths);
                const obj45 = { location: constants.MESSAGE_EMBED, messageId: data.message.id, notificationType: null };
                let TOP_MESSAGE_PUSH = data.notificationType;
                if (TOP_MESSAGE_PUSH == null) {
                  TOP_MESSAGE_PUSH = NotificationTypes.TOP_MESSAGE_PUSH;
                }
                obj45.notificationType = TOP_MESSAGE_PUSH;
                ActionSheetActionCreatorsDefault.openLazy(tmp104, "NotificationSurvey", obj45);
              }
            }
            break;
          case "bindInsertText":
            if (chatInputRef != null) {
              const current = chatInputRef.current;
              if (current != null) {
                let flag = data.addSpace;
                if (flag == null) {
                  flag = true;
                }
                current.insertText(data.text, null, flag);
              }
            }
            break;
        }
      }
    }
  } else {
    isAlertOrActionSheetOpen;
  }
}
