// discord_app/modules/age_assurance/age_notice/shouldShowAdminRestrictedServerGate.tsx
import Constants from "../../../Constants.tsx";
import ChannelRecord from "../../../records/ChannelRecord.tsx";
import GuildRecord from "../../../records/GuildRecord.tsx";
import AgeNoticeConstants from "AgeNoticeConstants.tsx";
import AgeNoticeExperiment from "AgeNoticeExperiment.tsx";
import AgeGroup from "../AgeGroup.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const isGuildTextChannelType = ChannelRecord.isGuildTextChannelType;
let closure_3 = GuildRecord.isGuildAgeRestrictedByDiscord;
let closure_5 = AgeNoticeConstants.AGE_NOTICE_ADMIN_RESTRICTED_SERVER_LOCATION;
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/shouldShowAdminRestrictedServerGate.tsx");

export function getAdminRestrictedServerGateAgeGroup(ageGroup) {
  ageGroup = ageGroup.ageGroup;
  ({ guild, isAdmin } = ageGroup);
  let tmp3 = null;
  if (ageGroup !== AgeGroup.AgeGroup.ADULT) {
    tmp3 = null;
    if (isAdmin) {
      tmp3 = null;
      if (closure_3(guild)) {
        tmp3 = null;
        if (tmpResult.isAgeNoticeEnabled(closure_5)) {
          tmp3 = ageGroup;
        }
        tmpResult = AgeNoticeExperiment;
      }
    }
  }
  return tmp3;
}
export function shouldShowAdminRestrictedServerGate(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    const ageGroup = AgeGroup.getAgeGroup();
    let tmp8 = null;
    if (ageGroup !== AgeGroup.AgeGroup.ADULT) {
      tmp8 = null;
      if (canResult) {
        tmp8 = null;
        if (closure_3(arg0)) {
          tmp8 = null;
          if (tmp2Result.isAgeNoticeEnabled(closure_5)) {
            tmp8 = ageGroup;
          }
          tmp2Result = AgeNoticeExperiment;
        }
      }
    }
    tmp = null != tmp8;
    canResult = PermissionStore.can(Permissions.MANAGE_GUILD, arg0);
  }
  return tmp;
}
export function isAdminRestrictedServerGateChannel(channel) {
  let tmp = null != channel;
  if (tmp) {
    tmp = isGuildTextChannelType(channel.type);
  }
  return tmp;
}
export function shouldReplaceAgeGateModalWithAdminRestrictedServerGate(guild, channel) {
  let tmp = null != guild && null != channel && channel.guild_id === guild.id;
  if (tmp) {
    let tmp2 = null != channel;
    if (tmp2) {
      tmp2 = isGuildTextChannelType(channel.type);
    }
    let tmp4 = tmp2;
    if (tmp4) {
      let tmp5 = null != guild;
      if (tmp5) {
        const ageGroup = AgeGroup.getAgeGroup();
        let tmp12 = null;
        if (ageGroup !== AgeGroup.AgeGroup.ADULT) {
          tmp12 = null;
          if (canResult) {
            tmp12 = null;
            if (closure_3(guild)) {
              tmp12 = null;
              if (tmp6Result.isAgeNoticeEnabled(closure_5)) {
                tmp12 = ageGroup;
              }
              tmp6Result = AgeNoticeExperiment;
            }
          }
        }
        tmp5 = null != tmp12;
        canResult = PermissionStore.can(Permissions.MANAGE_GUILD, guild);
      }
      tmp4 = tmp5;
    }
    tmp = tmp4;
  }
  return tmp;
}
