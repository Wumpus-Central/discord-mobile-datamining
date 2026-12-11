// discord_app/modules/channel/getChannelA11yLabel.tsx
import util from "../../intl/index.native.tsx";
import UserUtils from "../../utils/UserUtils.tsx";
import useChannelName from "useChannelName.tsx";
import isRoleRequiredDefault from "isRoleRequired.tsx";
import utils from "../content_inventory/utils.tsx";
import RelationshipStore from "../../stores/RelationshipStore.tsx";
import UserStore from "../../stores/UserStore.tsx";

require = fn;
const Constants = fn(1071);
({ ChannelTypes: hasOwnProperty, StatusTypes: closure_6 } = Constants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/channel/getChannelA11yLabel.tsx");

export default function getChannelA11yLabel(unread) {
  ({ channel, channelName } = unread);
  if (channelName === undefined) {
    channelName = useChannelName.computeChannelName(channel, UserStore, RelationshipStore);
  }
  let flag = unread.unread;
  if (flag === undefined) {
    flag = false;
  }
  let num = unread.mentionCount;
  if (num === undefined) {
    num = 0;
  }
  ({
    voiceStates,
    embeddedActivitiesCount,
    activityNames,
    isIncomingCall,
    isSubscriptionGated,
    needSubscriptionToAccess,
  } = unread);
  if (isIncomingCall === undefined) {
    isIncomingCall = false;
  }
  let flag2 = unread.isOngoingCall;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ voiceChannelStartTime, ignored } = unread);
  if (ignored === undefined) {
    ignored = false;
  }
  let flag3 = unread.blocked;
  if (flag3 === undefined) {
    flag3 = false;
  }
  if (isRoleRequiredDefault(channel)) {
    const intl = util.intl;
    const stringResult = intl.string(util.t["4qvAtn"]);
  }
  if (flag3) {
    const intl3 = util.intl;
    let stringResult1 = intl3.string(util.t.dByf4y);
  } else if (ignored) {
    const intl2 = util.intl;
    stringResult1 = intl2.string(util.t.mMCUM9);
  }
  const type = channel.type;
  if (constants.DM === type) {
    if (num > 0) {
      let fYqXVY = util.t.TO8LYt;
    } else {
      const t8 = util.t;
      if (flag) {
        fYqXVY = t8.F2MZsu;
      } else {
        fYqXVY = t8.fYqXVY;
      }
    }
  } else {
    if (constants.GROUP_DM === type) {
      if (num > 0) {
        let lts3Ld = util.t.Lo0dCa;
        let tmp47 = require;
        let tmp48 = require;
      } else {
        const t7 = util.t;
        if (flag) {
          lts3Ld = t7["fxxUo/"];
          tmp47 = require;
          tmp48 = require;
        } else {
          lts3Ld = t7.lts3Ld;
          tmp47 = require;
          tmp48 = require;
        }
      }
      const intl11 = tmp48(1113).intl;
      const obj2 = { channelName, mentionCount: num };
      items = [intl11.formatToPlainString(lts3Ld, obj2)];
      const intl12 = tmp48(1113).intl;
      const obj3 = { members: channel.recipients.length + 1 };
      items[1] = intl12.formatToPlainString(tmp48(1113).t.CxSA5N, obj3);
      let joined = items.join(", ");
      let tmp13 = tmp47;
    } else if (constants.GUILD_STORE === type) {
      let s0JADj = util.t.Bo4msg;
      tmp13 = require;
    } else if (constants.GUILD_DIRECTORY === type) {
      s0JADj = util.t["92EAF2"];
      tmp13 = require;
    } else if (constants.GUILD_ANNOUNCEMENT === type) {
      if (num > 0) {
        let WJ3MPt = util.t.sDKIpm;
        let tmp42 = require;
      } else {
        const t6 = util.t;
        if (flag) {
          WJ3MPt = t6.VM7z8f;
          tmp42 = require;
        } else {
          WJ3MPt = t6.WJ3MPt;
          tmp42 = require;
        }
      }
      tmp13 = tmp42;
      s0JADj = WJ3MPt;
    } else if (constants.GUILD_APP === type) {
      if (num > 0) {
        let F98YPC = util.t.BILI3J;
        let tmp39 = require;
      } else {
        const t5 = util.t;
        if (flag) {
          F98YPC = t5["xzhzM/"];
          tmp39 = require;
        } else {
          F98YPC = t5.F98YPC;
          tmp39 = require;
        }
      }
      tmp13 = tmp39;
      s0JADj = F98YPC;
    } else if (constants.GUILD_FORUM === type) {
      if (num > 0) {
        let Ajnhpa = util.t.rSsuUF;
        let tmp36 = require;
      } else {
        const t4 = util.t;
        if (flag) {
          Ajnhpa = t4["dr/Oik"];
          tmp36 = require;
        } else {
          Ajnhpa = t4.Ajnhpa;
          tmp36 = require;
        }
      }
      tmp13 = tmp36;
      s0JADj = Ajnhpa;
    } else if (constants.GUILD_MEDIA === type) {
      if (num > 0) {
        let KuUltE = util.t.KqEUsJ;
        let tmp33 = require;
      } else {
        const t3 = util.t;
        if (flag) {
          KuUltE = t3["37AyNG"];
          tmp33 = require;
        } else {
          KuUltE = t3.KuUltE;
          tmp33 = require;
        }
      }
      tmp13 = tmp33;
      s0JADj = KuUltE;
    } else if (constants.GUILD_VOICE === type) {
      const intl4 = util.intl;
      const obj4 = { channelName };
      const items1 = [intl4.formatToPlainString(util.t.bkpadO, obj4)];
      if (num > 0) {
        const intl5 = util.intl;
        const obj5 = { mentionCount: num };
        items1.push(intl5.formatToPlainString(util.t["3l1GOx"], obj5));
      }
      if (flag) {
        const intl6 = util.intl;
        items1.push(intl6.string(util.t.x5zAGZ));
      }
      const userLimit = channel.userLimit;
      if (null != voiceStates) {
        if (voiceStates.length > 0) {
          const diff = voiceStates.length - 3;
          const substr = voiceStates.slice(0, 3);
          const mapped = substr.map((nick) => {
            nick = nick.nick;
            if (nick == null) {
              nick = UserUtils.getName(tmp);
            }
            return nick;
          });
          items1.push(mapped.join(", "));
          if (0 < diff) {
            const intl7 = util.intl;
            const obj6 = { overflow: diff };
            items1.push(intl7.formatToPlainString(util.t.sfgpgr, obj6));
          }
          if (tmp26) {
            const intl8 = util.intl;
            const obj7 = { userCount: voiceStates.length, limit: userLimit };
            items1.push(intl8.formatToPlainString(util.t["6qgTOF"], obj7));
          }
          tmp26 = null != userLimit && userLimit > 0;
        }
      }
      if (null != voiceChannelStartTime) {
        const intl9 = util.intl;
        const obj8 = { duration: null };
        const obj9 = { start: voiceChannelStartTime };
        const _Date = Date;
        obj8.duration = utils.formatActiveA11yTimestamp(obj9, Date.now());
        items1.push(intl9.formatToPlainString(util.t.JQtsGh, obj8));
        const tmp21Result = utils;
      }
      if (tmp30) {
        const intl10 = util.intl;
        const obj10 = { activeActivities: activityNames.join(", ") };
        items1.push(intl10.formatToPlainString(util.t.LmYuHT, obj10));
      }
      joined = items1.join(", ");
      tmp13 = require;
      tmp30 = null != activityNames && activityNames.length > 0;
    } else if (constants.GUILD_STAGE_VOICE === type) {
      s0JADj = util.t.TPPk2T;
      tmp13 = require;
    } else {
      if (constants.ANNOUNCEMENT_THREAD !== type) {
        if (constants.PUBLIC_THREAD !== type) {
          if (constants.PRIVATE_THREAD !== type) {
            if (constants.MEDIA_THREAD !== type) {
              if (constants.GUILD_TEXT !== type) {
                if (constants.GUILD_CATEGORY !== type) {
                  if (constants.GUILD_SPACE !== type) {
                    const UNKNOWN = constants.UNKNOWN;
                  }
                }
              }
              if (num > 0) {
                s0JADj = util.t.g8ONM0;
                tmp13 = require;
              } else {
                const t = util.t;
                if (flag) {
                  s0JADj = t.smf1CZ;
                  tmp13 = require;
                } else {
                  s0JADj = t.s0JADj;
                  tmp13 = require;
                }
              }
            }
          }
        }
      }
      if (num > 0) {
        let prop = util.t["ZL7+I6"];
        let tmp18 = require;
      } else {
        const t2 = util.t;
        if (flag) {
          prop = t2.YlVvmc;
          tmp18 = require;
        } else {
          prop = t2["0nZpiF"];
          tmp18 = require;
        }
      }
      tmp13 = tmp18;
      s0JADj = prop;
    }
    if (null != joined) {
      const items2 = [joined];
      let items4 = items2;
    } else if (null != s0JADj) {
      const intl13 = tmp13(1113).intl;
      const obj11 = { channelName, mentionCount: num };
      const items3 = [intl13.formatToPlainString(s0JADj, obj11)];
      items4 = items3;
    } else {
      items4 = [];
    }
    if (null != stringResult1) {
      items4.unshift(stringResult1);
    }
    if (isIncomingCall) {
      const intl15 = tmp13(1113).intl;
      items4.push(intl15.string(tmp13(1113).t["fk1/bX"]));
    } else if (flag2) {
      const intl14 = tmp13(1113).intl;
      items4.push(intl14.string(tmp13(1113).t["NGg/fm"]));
    }
    let tmp59 = null != embeddedActivitiesCount;
    if (tmp59) {
      tmp59 = embeddedActivitiesCount > 0;
    }
    if (tmp59) {
      const intl16 = tmp13(1113).intl;
      const obj12 = { activitiesCount: embeddedActivitiesCount };
      items4.push(intl16.formatToPlainString(tmp13(1113).t.O6PLYd, obj12));
    }
    if (channel.isNSFW()) {
      const intl17 = tmp13(1113).intl;
      items4.push(intl17.string(tmp13(1113).t.jVv7YM));
    }
    if (channel.isSpoilerChannel()) {
      const intl18 = tmp13(1113).intl;
      items4.push(intl18.string(tmp13(1113).t["+Pu3G1"]));
    }
    if (!isSubscriptionGated) {
      if (null != undefined) {
        items4.push(undefined);
      }
      if (null != stringResult) {
        items4.push(stringResult);
      }
      return items4.join(", ");
    } else {
      const intl19 = tmp13(1113).intl;
      const string = intl19.string;
      let t1 = tmp13(1113).t;
      if (needSubscriptionToAccess) {
        t1 = t1["oj+HOs"];
        let stringResult2 = string(t1);
      } else {
        stringResult2 = string(t1.xI3TQQ);
      }
    }
  }
}
export function getStatusLabel(status) {
  if (constants2.ONLINE === status) {
    return UserUtils.humanizeStatus(constants2.ONLINE);
  } else if (constants2.IDLE === status) {
    return UserUtils.humanizeStatus(constants2.IDLE);
  } else if (constants2.DND === status) {
    return UserUtils.humanizeStatus(constants2.DND);
  } else if (constants2.INVISIBLE === status) {
    return UserUtils.humanizeStatus(constants2.INVISIBLE);
  } else if (constants2.OFFLINE === status) {
    return UserUtils.humanizeStatus(constants2.OFFLINE);
  } else {
    return "";
  }
}
export function getChannelA11yHint(userStatus) {
  userStatus = userStatus.userStatus;
  items = [];
  ({ channel, muted } = userStatus);
  if (userStatus.isFavorite) {
    const intl = util.intl;
    items.push(intl.string(util.t.cCPjSK));
  }
  if (true === muted) {
    const intl2 = util.intl;
    items.push(intl2.string(util.t.C4zCMb));
    return items.join(", ");
  } else {
    if (channel.type === constants.DM) {
      if (null != userStatus) {
        if (constants2.ONLINE === userStatus) {
          let str = UserUtils.humanizeStatus(constants2.ONLINE);
        } else if (constants2.IDLE === userStatus) {
          str = UserUtils.humanizeStatus(constants2.IDLE);
        } else if (constants2.DND === userStatus) {
          str = UserUtils.humanizeStatus(constants2.DND);
        } else if (constants2.INVISIBLE === userStatus) {
          str = UserUtils.humanizeStatus(constants2.INVISIBLE);
        } else {
          str = "";
          if (constants2.OFFLINE === userStatus) {
            str = UserUtils.humanizeStatus(constants2.OFFLINE);
          }
        }
        if ("" !== str) {
          items.push(str);
        }
      }
    }
    let joined;
    if (items.length > 0) {
      joined = items.join(", ");
    }
    return joined;
  }
}
