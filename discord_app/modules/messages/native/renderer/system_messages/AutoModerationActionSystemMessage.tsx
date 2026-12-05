// discord_app/modules/messages/native/renderer/system_messages/AutoModerationActionSystemMessage.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import Constants from "../../../../../Constants.tsx";
import util from "../../../../../intl/index.native.tsx";
import AvatarUtils from "../../../../../utils/AvatarUtils.tsx";
import utils_AvatarUtils from "../../../../../utils/native/AvatarUtils.tsx";
import _modDef2174 from "../../../../../../_runtime/metro/02174__.js";
import DateUtils from "../../../../../utils/DateUtils.tsx";
import CommunicationDisabledUtils from "../../../../guild_communication_disabled/CommunicationDisabledUtils.tsx";
import shared from "../../../../../design/shared.tsx";
import useChannelName from "../../../../channel/useChannelName.tsx";
import useMessageAuthor from "../../../useMessageAuthor.tsx";
import _modDef6918 from "../../../../../../_runtime/metro/06918__.js";
import RowGeneratorStyleSheet from "../RowGeneratorStyleSheet.tsx";
import AutomodMessageUtils from "../../../../guild_automod/AutomodMessageUtils.tsx";
import createCommonMessageDefault from "createCommonMessage.tsx";
import AutomodNotificationEmbedTypeKeys from "../../../../../../discord_common/js/shared/shared-constants/AutomodNotificationEmbedTypeKeys.tsx";
import AutomodRaidAlertTypes from "../../../../../../discord_common/js/shared/shared-constants/AutomodRaidAlertTypes.tsx";
import GuildAntiRaidUtils from "../../../../guild_antiraid/GuildAntiRaidUtils.tsx";
import _modDef8473 from "../../../../../../_runtime/metro/08473__.js";
import getRoleIcon from "../getRoleIcon.tsx";
import get_ActivityIndicator from "../../../../../../_runtime/metro/00017__.js";
import ChannelStore from "../../../../../stores/ChannelStore.tsx";
import GuildMemberStore from "../../../../../stores/GuildMemberStore.tsx";
import PermissionStore from "../../../../../stores/PermissionStore.tsx";
import RelationshipStore from "../../../../../stores/RelationshipStore.tsx";
import UserStore from "../../../../../stores/UserStore.tsx";
import apply from "../../../../../../_runtime/00012_apply.js";
import size from "../../../../../../_runtime/metro/00002__.js";

({ processColor: c3, Image: closure_4 } = get_ActivityIndicator);
const Permissions = Constants.Permissions;
let closure_11 = apply.memoize((arg0) => {
  const unsafe_rawColors = nativeDefault.unsafe_rawColors;
  const obj2 = { defaultUsernameColor: null };
  const isThemeDarkResult = shared.isThemeDark(arg0);
  const tmp4 = shared.isThemeDark(arg0) ? unsafe_rawColors.WHITE : unsafe_rawColors.PRIMARY_630;
  obj2.defaultUsernameColor = RowGeneratorStyleSheet.processColorOrThrow(tmp4);
  return obj2;
});
let result = size.fileFinishedImporting(
  "modules/messages/native/renderer/system_messages/AutoModerationActionSystemMessage.tsx",
);

export function createAutoModerationActionSystemMessage(message) {
  ({ message, theme, roleStyle } = message);
  const defaultUsernameColor = closure_11(theme).defaultUsernameColor;
  if (obj.isAutomodMessageRecord(message)) {
    const result = AutomodMessageUtils.extractAutomodMessageFields(message);
    ({ keyword, embedChannel, flaggedMessageId, quarantineType } = result);
    ({ ruleName, content, embedChannelId, interactionUserId } = result);
    const channel = ChannelStore.getChannel(message.getChannelId());
    let guildId;
    if (channel != null) {
      guildId = channel.getGuildId();
    }
    const tmpResult = AutomodMessageUtils;
    const messageAuthor = useMessageAuthor.getMessageAuthor(message);
    ({ guildMemberAvatar, colorString, iconRoleId } = messageAuthor);
    const author = message.author;
    const tmpResult34 = useMessageAuthor;
    const canResult = PermissionStore.can(Permissions.VIEW_CHANNEL, embedChannel);
    let str = AutomodMessageUtils.getActionHeaderTextMobile(message, author, interactionUserId);
    const intl = util.intl;
    const stringResult = intl.string(util.t["94JbM3"]);
    const tmpResult35 = AutomodMessageUtils;
    const result1 = AutomodMessageUtils.isAutomodNotification(message);
    let tmp14 = null;
    let tmp15 = stringResult;
    if (result1) {
      let resolvedReason = AutomodMessageUtils.extractAutomodNotificationFields(message);
      const notificationType = resolvedReason.notificationType;
      if (AutomodMessageUtils.IS_BACKWARDS_COMPAT_RAID_TYPE !== notificationType) {
        if (AutomodNotificationEmbedTypeKeys.AutomodNotificationEmbedTypeKeys.RAID !== notificationType) {
          if (AutomodNotificationEmbedTypeKeys.AutomodNotificationEmbedTypeKeys.MENTION_RAID === notificationType) {
            let fromNowResult;
            if (null != resolvedReason.raidDatetime) {
              fromNowResult = _modDef2174(resolvedReason.raidDatetime).fromNow();
              const obj22 = _modDef2174(resolvedReason.raidDatetime);
            }
            const obj2 = {
              subtitleLeft: fromNowResult,
              header: null,
              headerColor: null,
              headerIconURL: null,
              headerIconColor: null,
              body: null,
              shouldShowActions: false,
            };
            const intl7 = util.intl;
            obj2.header = intl7.string(util.t.C2uIXE);
            const internal5 = nativeDefault.internal;
            obj2.headerColor = RowGeneratorStyleSheet.processColorOrThrow(
              internal5.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL),
            );
            const tmpResult38 = RowGeneratorStyleSheet;
            obj2.headerIconURL = React4.resolveAssetSource(AvatarUtils.makeSource(_modDef6918)).uri;
            const tmpResult39 = AvatarUtils;
            const internal6 = nativeDefault.internal;
            obj2.headerIconColor = RowGeneratorStyleSheet.processColorOrThrow(
              internal6.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL),
            );
            const intl8 = util.intl;
            obj2.body = intl8.string(util.t.SWIWEV);
            str = "";
            tmp14 = obj2;
            tmp15 = stringResult;
            const tmpResult40 = RowGeneratorStyleSheet;
          } else if (
            AutomodNotificationEmbedTypeKeys.AutomodNotificationEmbedTypeKeys.ACTIVITY_ALERTS_ENABLED ===
            notificationType
          ) {
            const userIdOfAutomodAction = AutomodMessageUtils.getUserIdOfAutomodAction(message);
            const user = UserStore.getUser(userIdOfAutomodAction);
            let member = null;
            if (null != userIdOfAutomodAction) {
              member = null;
              if (null != guildId) {
                member = GuildMemberStore.getMember(guildId, userIdOfAutomodAction);
              }
            }
            let nick;
            if (member != null) {
              nick = member.nick;
            }
            if (nick == null) {
              let username;
              if (user != null) {
                username = user.username;
              }
              nick = username;
            }
            if (null == user) {
              const obj3 = {
                header: null,
                headerColor: null,
                headerIconURL: null,
                headerIconColor: null,
                body: null,
                shouldShowActions: false,
                subtitleRight: null,
                subtitleLeft: null,
                enabledByAvatarURL: null,
                enabledByUsername: null,
                enabledByColor: null,
              };
              const intl4 = util.intl;
              obj3.header = intl4.string(util.t.lVLiFp);
              const internal3 = nativeDefault.internal;
              obj3.headerColor = RowGeneratorStyleSheet.processColorOrThrow(
                internal3.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_POSITIVE),
              );
              const tmpResult42 = RowGeneratorStyleSheet;
              obj3.headerIconURL = React4.resolveAssetSource(AvatarUtils.makeSource(_modDef8473)).uri;
              const tmpResult43 = AvatarUtils;
              const internal4 = nativeDefault.internal;
              obj3.headerIconColor = RowGeneratorStyleSheet.processColorOrThrow(
                internal4.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_POSITIVE),
              );
              const intl5 = util.intl;
              obj3.body = intl5.string(util.t["QV/8u5"]);
              const tmpResult44 = RowGeneratorStyleSheet;
              obj3.subtitleRight = _modDef2174(message.timestamp).fromNow();
              const intl6 = util.intl;
              obj3.subtitleLeft = intl6.string(util.t.qlFrXW);
              let uri1;
              if (undefined != null) {
                uri1 = undefined.uri;
              }
              obj3.enabledByAvatarURL = uri1;
              obj3.enabledByUsername = nick;
              let colorString1;
              if (member != null) {
                colorString1 = member.colorString;
              }
              let tmp31;
              if (null != colorString1) {
                tmp31 = React3(member.colorString);
              }
              obj3.enabledByColor = tmp31;
              str = "";
              tmp14 = obj3;
              tmp15 = stringResult;
              const obj21 = _modDef2174(message.timestamp);
            } else {
              let avatar;
              if (member != null) {
                avatar = member.avatar;
              }
              if (null == avatar) {
                let avatarSource = user.getAvatarSource(guildId, false, 16);
                tmpResult45.ensureAvatarSource(avatarSource);
              }
              tmpResult45 = utils_AvatarUtils;
              const obj4 = { userId: user.id, avatar: member.avatar, guildId };
              avatarSource = AvatarUtils.getGuildMemberAvatarSource(obj4, user);
              const tmpResult46 = AvatarUtils;
            }
            const tmpResult41 = AutomodMessageUtils;
          } else if (
            AutomodNotificationEmbedTypeKeys.AutomodNotificationEmbedTypeKeys.INTERACTION_BLOCKED === notificationType
          ) {
            const obj5 = {
              header: null,
              headerColor: null,
              headerIconURL: null,
              headerIconColor: null,
              body: null,
              shouldShowActions: false,
            };
            const intl2 = util.intl;
            obj5.header = intl2.string(util.t["2qTBw/"]);
            const internal = nativeDefault.internal;
            obj5.headerColor = RowGeneratorStyleSheet.processColorOrThrow(
              internal.resolveSemanticColor(theme, nativeDefault.colors.TEXT_SUBTLE),
            );
            const tmpResult47 = RowGeneratorStyleSheet;
            obj5.headerIconURL = React4.resolveAssetSource(AvatarUtils.makeSource(_modDef6918)).uri;
            const tmpResult48 = AvatarUtils;
            const internal2 = nativeDefault.internal;
            obj5.headerIconColor = RowGeneratorStyleSheet.processColorOrThrow(
              internal2.resolveSemanticColor(theme, nativeDefault.colors.TEXT_SUBTLE),
            );
            const intl3 = util.intl;
            obj5.body = intl3.string(util.t.Dc9wCp);
            str = "";
            tmp14 = obj5;
            tmp15 = stringResult;
            const tmpResult49 = RowGeneratorStyleSheet;
          } else {
            const obj6 = {
              header: null,
              headerColor: null,
              headerIconURL: null,
              headerIconColor: null,
              body: null,
              shouldShowActions: false,
            };
            const intl19 = util.intl;
            obj6.header = intl19.string(util.t.VdZCcC);
            const internal9 = nativeDefault.internal;
            obj6.headerColor = RowGeneratorStyleSheet.processColorOrThrow(
              internal9.resolveSemanticColor(theme, nativeDefault.colors.TEXT_SUBTLE),
            );
            const tmpResult50 = RowGeneratorStyleSheet;
            obj6.headerIconURL = React4.resolveAssetSource(AvatarUtils.makeSource(_modDef6918)).uri;
            const tmpResult51 = AvatarUtils;
            const internal10 = nativeDefault.internal;
            obj6.headerIconColor = RowGeneratorStyleSheet.processColorOrThrow(
              internal10.resolveSemanticColor(theme, nativeDefault.colors.TEXT_SUBTLE),
            );
            const intl20 = util.intl;
            obj6.body = intl20.string(util.t["NxHYX/"]);
            str = "";
            tmp14 = obj6;
            tmp15 = stringResult;
            const tmpResult52 = RowGeneratorStyleSheet;
          }
        }
      }
      let fromNowResult1;
      if (null != resolvedReason.raidDatetime) {
        fromNowResult1 = _modDef2174(resolvedReason.raidDatetime).fromNow();
        const obj27 = _modDef2174(resolvedReason.raidDatetime);
      }
      let str2 = "";
      if (null != resolvedReason.raidDatetime) {
        const _Date = Date;
        const date = new Date(resolvedReason.raidDatetime);
        str2 = date.toLocaleString(util.intl.currentLocale, GuildAntiRaidUtils.DATE_CONFIG);
      }
      const tmp43 = resolvedReason.raidType === AutomodRaidAlertTypes.AutomodRaidAlertTypes.DM_RAID;
      const intl9 = util.intl;
      const formatToPlainString = intl9.formatToPlainString;
      const t = util.t;
      if (tmp43) {
        const obj7 = { dmsSent: resolvedReason.dmsSent };
        let formatToPlainStringResult = formatToPlainString(t["5C8Mh3"], obj7);
      } else {
        const obj8 = { joinCount: resolvedReason.joinAttempts };
        formatToPlainStringResult = formatToPlainString(t["4ylIiu"], obj8);
      }
      const obj9 = {
        subtitleLeft: formatToPlainStringResult,
        severity: formatToPlainStringResult,
        subtitleRight: fromNowResult1,
        startTime: fromNowResult1,
        header: null,
        headerColor: null,
        headerIconURL: null,
        headerIconColor: null,
        body: null,
        shouldShowActions: true,
      };
      const intl10 = util.intl;
      const string = intl10.string;
      const t2 = util.t;
      if (tmp43) {
        let stringResult1 = string(t2["8+lHUb"]);
      } else {
        stringResult1 = string(t2.xMwcwV);
      }
      obj9.header = stringResult1;
      const tmpResult37 = AutomodMessageUtils;
      const internal7 = nativeDefault.internal;
      obj9.headerColor = RowGeneratorStyleSheet.processColorOrThrow(
        internal7.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL),
      );
      let getRaidAlertResolveCTAText = React4.resolveAssetSource;
      let internal8 = AvatarUtils;
      let intl11 = internal8.makeSource;
      obj9.headerIconURL = getRaidAlertResolveCTAText(intl11(importDefault(tmp43 ? 8472 : 6918))).uri;
      const tmpResult53 = RowGeneratorStyleSheet;
      internal8 = nativeDefault.internal;
      obj9.headerIconColor = RowGeneratorStyleSheet.processColorOrThrow(
        internal8.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL),
      );
      intl11 = util.intl;
      const obj10 = { dateTime: str2 };
      obj9.body = intl11.formatToPlainString(util.t["4QIIZl"], obj10);
      const intl12 = util.intl;
      intl12.string(util.t.ufawcw);
      const tmpResult55 = AutomodMessageUtils;
      getRaidAlertResolveCTAText = tmpResult55.getRaidAlertResolveCTAText;
      resolvedReason = resolvedReason.resolvedReason;
      const raidAlertResolveCTAText = getRaidAlertResolveCTAText(resolvedReason);
      const tmpResult54 = RowGeneratorStyleSheet;
    }
    if (null == guildId) {
      let member1 = null;
      if (null != guildId) {
        member1 = GuildMemberStore.getMember(guildId, author.id);
      }
      let roleIcon;
      if (null != iconRoleId) {
        if (null != guildId) {
          const obj11 = { guildId, roleId: iconRoleId, size: 18 };
          roleIcon = getRoleIcon.getRoleIcon(obj11);
          const tmpResult56 = getRoleIcon;
        }
      }
      const obj12 = {};
      const merged = Object.assign(createCommonMessageDefault(message));
      obj12.roleIcon = roleIcon;
      obj12.authorId = author.id;
      const intl13 = util.intl;
      obj12.username = intl13.string(util.t.hG1StD);
      const tmpResult57 = utils_AvatarUtils;
      const tmpResult58 = AvatarUtils;
      obj12.avatarURL = tmpResult57.ensureAvatarSource(
        tmpResult58.makeSource(utils_AvatarUtils.getAutomodAvatarURL()),
      ).uri;
      obj12.colorString = React3(colorString);
      const obj13 = {
        headerText: str,
        headerBadgeText: null,
        keywordDisplayText: null,
        message: null,
        notification: null,
        ruleDisplayText: null,
        reasonDisplayText: null,
        actionsIconURL: null,
        actionsText: null,
        feedbackText: null,
      };
      const intl14 = util.intl;
      obj13.headerBadgeText = intl14.string(util.t["70CJbT"]);
      let str3 = "";
      if (null != keyword) {
        const intl15 = util.intl;
        const obj14 = { keyword };
        str3 = intl15.formatToPlainString(util.t.SYIUTR, obj14);
      }
      obj13.keywordDisplayText = str3;
      if (flaggedMessageId == null) {
        flaggedMessageId = message.id;
      }
      const obj15 = {
        id: flaggedMessageId,
        channelId: null,
        guildId: null,
        userId: null,
        channelName: null,
        username: null,
        usernameColor: null,
        roleColor: null,
        shouldShowRoleDot: null,
        colorString: null,
        avatarURL: null,
        content: null,
        communicationDisabled: null,
        timestamp: null,
      };
      let id;
      if (embedChannel != null) {
        id = embedChannel.id;
      }
      if (id == null) {
        id = embedChannelId;
      }
      if (id == null) {
        id = message.channel_id;
      }
      obj15.channelId = id;
      obj15.guildId = guildId;
      obj15.userId = author.id;
      let channelName;
      if (canResult) {
        if (null == quarantineType) {
          if (null != embedChannel) {
            channelName = useChannelName.computeChannelName(embedChannel, UserStore, RelationshipStore);
            const tmpResult60 = useChannelName;
          }
        }
      }
      obj15.channelName = channelName;
      obj15.username = messageAuthor.nick;
      let tmp67 = defaultUsernameColor;
      if ("username" === roleStyle) {
        let tmp61Result = React3(colorString);
        if (tmp61Result == null) {
          tmp61Result = defaultUsernameColor;
        }
        tmp67 = tmp61Result;
      }
      obj15.usernameColor = tmp67;
      obj15.roleColor = React3(colorString);
      obj15.shouldShowRoleDot = "dot" === roleStyle && null != colorString;
      let tmp61Result2 = React3(colorString);
      if (tmp61Result2 == null) {
        tmp61Result2 = defaultUsernameColor;
      }
      obj15.colorString = tmp61Result2;
      obj15.avatarURL = null;
      obj15.content = content;
      const tmpResult59 = utils_AvatarUtils;
      obj15.communicationDisabled = CommunicationDisabledUtils.isMemberCommunicationDisabled(member1);
      const tmpResult61 = CommunicationDisabledUtils;
      obj15.timestamp = DateUtils.accessibilityLabelCalendarFormat(message.timestamp);
      obj13.message = obj15;
      obj13.notification = tmp14;
      const intl16 = util.intl;
      const obj16 = { ruleName };
      obj13.ruleDisplayText = intl16.formatToPlainString(util.t.ZoOyKB, obj16);
      let formatToPlainStringResult1 = null;
      if (null != quarantineType) {
        const intl17 = util.intl;
        const obj17 = { reason: AutomodMessageUtils.getQuarantineReasonString(quarantineType) };
        formatToPlainStringResult1 = intl17.formatToPlainString(util.t["26bB2M"], obj17);
        const tmpResult63 = AutomodMessageUtils;
      }
      obj13.reasonDisplayText = formatToPlainStringResult1;
      const tmpResult62 = DateUtils;
      obj13.actionsIconURL = React4.resolveAssetSource(
        AvatarUtils.makeSource(importDefault(result1 ? 8475 : 8476)),
      ).uri;
      const intl18 = util.intl;
      const string2 = intl18.string;
      const t3 = util.t;
      if (result1) {
        let string2Result = string2(t3.UgXhdn);
      } else {
        string2Result = string2(t3.DEoVWZ);
      }
      obj13.actionsText = string2Result;
      obj13.feedbackText = tmp15;
      obj12.autoModerationContext = obj13;
      return obj12;
    } else {
      utils_AvatarUtils;
      if (null == guildMemberAvatar) {
        let avatarSource1 = author.getAvatarSource(undefined);
        const uri = tmp53(avatarSource1).uri;
      }
      const obj18 = { userId: author.id, avatar: guildMemberAvatar, guildId };
      avatarSource1 = AvatarUtils.getGuildMemberAvatarSource(obj18, author);
      const tmpResult66 = AvatarUtils;
    }
    const tmpResult36 = AutomodMessageUtils;
  } else {
    return null;
  }
  obj = AutomodMessageUtils;
}
