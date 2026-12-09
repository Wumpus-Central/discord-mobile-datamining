// === Module 20247: ExplicitMediaManagerUtils ===

// Module 20247 (ExplicitMediaManagerUtils)
import ThreadMembersStore from "ThreadMembersStore" /* 8240 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/explicit_media_redaction/ExplicitMediaManagerUtils.tsx");

export function hasAttachmentsEmbedsComponentsOrSnapshots(message) {
  if (null == message) {
    return false;
  } else {
    const obj = "messageSnapshots" in message ? message.messageSnapshots : message.message_snapshots;
    let tmp = null != message.attachments;
    if (tmp) {
      tmp = message.attachments.length > 0;
    }
    if (!tmp) {
      let tmp2 = null != message.embeds;
      if (tmp2) {
        tmp2 = message.embeds.length > 0;
      }
      tmp = tmp2;
    }
    if (!tmp) {
      let tmp3 = null != message.components;
      if (tmp3) {
        tmp3 = message.components.length > 0;
      }
      tmp = tmp3;
    }
    if (!tmp) {
      let tmp4 = null != obj;
      if (tmp4) {
        let someResult;
        if (obj != null) {
          someResult = obj.some((message) => {
            message = message.message;
            let tmp = null != message.attachments;
            if (tmp) {
              tmp = message.attachments.length > 0;
            }
            if (!tmp) {
              let tmp2 = null != message.embeds;
              if (tmp2) {
                tmp2 = message.embeds.length > 0;
              }
              tmp = tmp2;
            }
            if (!tmp) {
              let tmp3 = null != message.components;
              if (tmp3) {
                tmp3 = message.components.length > 0;
              }
              tmp = tmp3;
            }
            return tmp;
          });
        }
        tmp4 = someResult;
      }
      tmp = tmp4;
    }
    return tmp;
  }
}
export function shouldJitterMessageScan(channel) {
  if (null == channel) {
    return true;
  } else if (null == channel.getGuildId()) {
    return false;
  } else if (channel.isThread()) {
    let memberCount = ThreadMembersStore.getMemberCount(channel.id);
    if (memberCount == null) {
      memberCount = channel.memberCount;
    }
    let tmp2 = null == memberCount;
    if (!tmp2) {
      tmp2 = memberCount >= 50;
    }
    return tmp2;
  } else {
    return true;
  }
}