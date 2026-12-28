// discord_app/modules/in_app_notifications/native/InAppNotificationUtils.tsx
import apply from "../../../../_runtime/00012_apply.js";
import DurationsDefault from "../../../utils/Durations.tsx";
import v1 from "../../../../_runtime/01273_v1.js";
import AppAnalyticsUtilsDefault from "../../app_analytics/AppAnalyticsUtils.tsx";
import isForwardMessageDefault from "../../forwarding/isForwardMessage.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const REACTION_MILESTONE_COUNTS = fn(11384).REACTION_MILESTONE_COUNTS;
const Constants = fn(1071);
({
  AnalyticEvents: hasOwnProperty,
  ChannelTypes: closure_6,
  InAppNotificationTypes: metroImportDefault,
  MessageEmbedTypes: closure_8,
  MessageFlags: closure_9,
} = Constants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_notifications/native/InAppNotificationUtils.tsx");

export function isReactionMilestoneNotification(reactions, type) {
  if (null != type) {
    if (type !== constants2.GUILD_ANNOUNCEMENT) {
      return REACTION_MILESTONE_COUNTS.has(
        apply.sumBy(reactions, (count_details) => {
          count_details = count_details.count_details;
          let num;
          if (count_details != null) {
            num = count_details.burst;
          }
          if (num == null) {
            num = 0;
          }
          let num2;
          if (count_details != null) {
            num2 = count_details.normal;
          }
          if (num2 == null) {
            num2 = 0;
          }
          return num + num2;
        }),
      );
    }
  }
  return false;
}
export function generateInAppNotificationId() {
  return v1.v4();
}
export function getMessagePreviewTextVariant() {
  let str = "body-md/medium";
  if (obj.isIOS()) {
    str = "body-md/normal";
  }
  return str;
}
export function getNotificationDuration(ALERT) {
  if (constants3.MESSAGE !== ALERT) {
    if (constants3.MESSAGE_FAILED_TO_SEND !== ALERT) {
      if (constants3.FORUM_THREAD_CREATED !== ALERT) {
        if (constants3.BUG_REPORTER !== ALERT) {
          if (constants3.REACTION !== ALERT) {
            if (constants3.MESSAGE_REQUEST !== ALERT) {
              if (constants3.CONJURE_TURN !== ALERT) {
                if (constants3.ALERT === ALERT) {
                  return 30 * DurationsDefault.Millis.SECOND;
                } else {
                  if (constants3.MESSAGE_REMINDER !== ALERT) {
                    if (constants3.RESTRICTED_HOURS_WARNING !== ALERT) {
                      if (constants3.STAGE_SPEAK_INVITE === ALERT) {
                        return 15 * DurationsDefault.Millis.SECOND;
                      } else if (constants3.RESTRICTED_SCHEDULE_UPDATED === ALERT) {
                        return 7 * DurationsDefault.Millis.SECOND;
                      }
                    }
                  }
                  return 10 * DurationsDefault.Millis.SECOND;
                }
              }
            }
          }
        }
      }
    }
  }
  return 5 * DurationsDefault.Millis.SECOND;
}
export function useHasPreviewableMedia(message) {
  items = [message];
  return noop.useMemo(() => {
    let hasFlagResult = message.hasFlag(constants4.IS_VOICE_MESSAGE);
    if (!hasFlagResult) {
      hasFlagResult = message.attachments.length > 0;
    }
    if (!hasFlagResult) {
      let everyResult = message.embeds.length > 0;
      if (everyResult) {
        let embeds = message.embeds;
        everyResult = embeds.every((type) => type.type === constants.GIFV);
      }
      hasFlagResult = everyResult;
    }
    if (!hasFlagResult) {
      hasFlagResult = message.stickerItems.length > 0;
    }
    if (!hasFlagResult) {
      let someResult = isForwardMessageDefault(message);
      if (someResult) {
        const messageSnapshots = message.messageSnapshots;
        someResult = messageSnapshots.some((message) => {
          message = message.message;
          let hasFlagResult = message.hasFlag(constants.IS_VOICE_MESSAGE);
          if (!hasFlagResult) {
            hasFlagResult = message.attachments.length > 0;
          }
          if (!hasFlagResult) {
            let everyResult = message.embeds.length > 0;
            if (everyResult) {
              const embeds = message.embeds;
              everyResult = embeds.every((type) => type.type === constants.GIFV);
            }
            hasFlagResult = everyResult;
          }
          if (!hasFlagResult) {
            hasFlagResult = message.stickerItems.length > 0;
          }
          return hasFlagResult;
        });
      }
      hasFlagResult = someResult;
    }
    return hasFlagResult;
  }, items);
}
export function extractMetadataFromNotification(c0) {
  const type = _require.type;
  if (constants3.MESSAGE !== type) {
    if (constants3.REACTION !== type) {
      if (constants3.ALERT !== type) {
        if (constants3.STAGE_SPEAK_INVITE !== type) {
          if (constants3.FORUM_THREAD_CREATED === type) {
            const thread = _require.thread;
            let guild_id;
            if (thread != null) {
              guild_id = thread.guild_id;
            }
            const thread2 = _require.thread;
            let id;
            if (thread2 != null) {
              id = thread2.id;
            }
            let channelId = id;
            let tmp4 = guild_id;
          } else if (constants3.MESSAGE_FAILED_TO_SEND === type) {
            channelId = _require.channelId;
          } else if (constants3.MESSAGE_REMINDER === type) {
            const channel9 = _require.channel;
            let guild_id1;
            if (channel9 != null) {
              guild_id1 = channel9.guild_id;
            }
            const channel = _require.channel;
            let id1;
            if (channel != null) {
              id1 = channel.id;
            }
            const channel2 = _require.channel;
            let type1;
            if (channel2 != null) {
              type1 = channel2.type;
            }
            let tmp2 = type1;
            channelId = id1;
            tmp4 = guild_id1;
          }
        }
      }
      const guild = _require.guild;
      let id2;
      if (guild != null) {
        id2 = guild.id;
      }
      if (id2 == null) {
        const channel3 = _require.channel;
        let guild_id2;
        if (channel3 != null) {
          guild_id2 = channel3.guild_id;
        }
        id2 = guild_id2;
      }
      const channel4 = _require.channel;
      let id3;
      if (channel4 != null) {
        id3 = channel4.id;
      }
      const channel5 = _require.channel;
      let type2;
      if (channel5 != null) {
        type2 = channel5.type;
      }
      tmp2 = type2;
      channelId = id3;
      tmp4 = id2;
    }
    const obj = { guildId: tmp4, channelId, messageId: tmp3, channelType: tmp2 };
    return obj;
  }
  const guild2 = _require.guild;
  let id4;
  if (guild2 != null) {
    id4 = guild2.id;
  }
  if (id4 == null) {
    const channel6 = _require.channel;
    let guild_id3;
    if (channel6 != null) {
      guild_id3 = channel6.guild_id;
    }
    id4 = guild_id3;
  }
  const channel7 = _require.channel;
  let id5;
  if (channel7 != null) {
    id5 = channel7.id;
  }
  const message = _require.message;
  let id6;
  if (message != null) {
    id6 = message.id;
  }
  const channel8 = _require.channel;
  let type3;
  if (channel8 != null) {
    type3 = channel8.type;
  }
  tmp2 = type3;
  channelId = id5;
  tmp4 = id4;
  tmp3 = id6;
}
export function trackDismissed(arg0) {
  ({ guildId, channelId, type, dismissReason, inAppNotificationId, messageId } = arg0);
  AppAnalyticsUtilsDefault.trackWithMetadata(constants.IN_APP_NOTIFICATION_DISMISSED, {
    type,
    guild_id: guildId,
    channel_id: channelId,
    dismiss_reason: dismissReason,
    in_app_notification_id: inAppNotificationId,
    message_id: messageId,
  });
}
