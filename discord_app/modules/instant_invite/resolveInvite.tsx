// discord_app/modules/instant_invite/resolveInvite.tsx
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import TypeUtils from "../../../discord_common/js/packages/type-utils/TypeUtils.tsx";
import InviteTypeUtils from "InviteTypeUtils.tsx";
import InviteTargetTypes from "../../../discord_common/js/shared/shared-constants/InviteTargetTypes.tsx";
import InviteErrorUtils from "../../utils/InviteErrorUtils.tsx";
import inviteLookupCooldown from "inviteLookupCooldown.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import GuildStore from "../../stores/GuildStore.tsx";

require = fn;
const InviteTypes = fn(5836).InviteTypes;
const Constants = fn(1071);
({
  Endpoints: closure_6,
  AnalyticEvents: metroImportDefault,
  LoggingInviteTypes: closure_8,
  AbortCodes: closure_9,
} = Constants);
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/instant_invite/resolveInvite.tsx");

export default function resolveInvite(code, arg1, inviteInstanceId) {
  let obj6 = code;
  let signal2 = arg1;
  let obj7 = inviteInstanceId;
  let result = obj6(obj7[6]).parseExtraDataFromInviteKey(code);
  const baseCode = result.baseCode;
  let abort = baseCode;
  ({ targetChannelId, targetMessageId, guildScheduledEventId } = result);
  let obj = obj6(obj7[6]);
  const tmp4 = signal2;
  const obj3 = { invite_code: baseCode, invite_instance_id: null };
  inviteInstanceId = undefined;
  if (inviteInstanceId != null) {
    inviteInstanceId = inviteInstanceId.inviteInstanceId;
  }
  obj3.invite_instance_id = inviteInstanceId;
  signal2(obj7[7]).track(constants.INVITE_OPENED, obj3);
  let aborted;
  if (inviteInstanceId != null) {
    const signal = inviteInstanceId.signal;
    if (signal != null) {
      aborted = signal.aborted;
    }
  }
  if (!aborted) {
    let prop;
    if (inviteInstanceId != null) {
      prop = inviteInstanceId.failImmediatelyWhenRateLimited;
    }
    if (true === prop) {
      const _Date = Date;
      const timestamp = Date.now();
      tmp(tmp2[8]);
    }
    value = map.get(code);
    if (null != value) {
      let signal1;
      if (inviteInstanceId != null) {
        signal1 = inviteInstanceId.signal;
      }
      obj6 = value;
      signal2 = signal1;
      const abort2 = function abort() {
        const consumers = obj6.consumers;
        consumers.delete(obj7);
        obj7.stop();
        let started = obj6.started;
        if (!started) {
          started = 0 !== obj6.consumers.size;
        }
        if (!started) {
          obj6.cancel();
        }
      };
      abort = abort2;
      let obj4 = {
        signal: signal1,
        stop() {
          let removed;
          if (signal2 != null) {
            removed = signal2.removeEventListener("abort", abort);
          }
          return removed;
        },
      };
      obj7 = obj4;
      const consumers2 = value.consumers;
      consumers2.add(obj4);
      if (signal1 != null) {
        const listener = signal1.addEventListener("abort", abort2, { once: true });
      }
      return value.promise;
    } else {
      const _AbortController = AbortController;
      const abortController = new AbortController();
      code = function cancel() {};
      const promise = new Promise((arg0) => {
        closure_5 = arg0;
      });
      obj6 = { promise, consumers: null, started: false, cancel: null };
      const _Set = Set;
      set = new Set();
      obj6.consumers = set;
      obj6.cancel = function cancel() {
        abortController.abort();
        if (map.get(obj6) === obj6) {
          map.delete(obj6);
        }
        code({ invite: null, code: obj6, cancelled: true });
      };
      signal2 = undefined;
      if (inviteInstanceId != null) {
        signal2 = inviteInstanceId.signal;
      }
      abort = function abort() {
        const consumers = obj6.consumers;
        consumers.delete(obj7);
        obj7.stop();
        let started = obj6.started;
        if (!started) {
          started = 0 !== obj6.consumers.size;
        }
        if (!started) {
          obj6.cancel();
        }
      };
      obj7 = {
        signal: signal2,
        stop() {
          let removed;
          if (signal2 != null) {
            removed = signal2.removeEventListener("abort", abort);
          }
          return removed;
        },
      };
      let consumers = obj6.consumers;
      consumers.add(obj7);
      if (signal2 != null) {
        const listener1 = signal2.addEventListener("abort", abort, { once: true });
      }
      let inputValue;
      if (inviteInstanceId != null) {
        inputValue = inviteInstanceId.inputValue;
      }
      const obj8 = {
        inputValue,
        with_counts: true,
        with_expiration: true,
        guild_scheduled_event_id: guildScheduledEventId,
        target_channel_id: targetChannelId,
        target_message_id: targetMessageId,
        with_permissions: true,
        with_games: null,
        with_guild_experiments: null,
      };
      let withGames;
      if (inviteInstanceId != null) {
        withGames = inviteInstanceId.withGames;
      }
      obj8.with_games = withGames || undefined;
      let withGuildExperiments;
      if (inviteInstanceId != null) {
        withGuildExperiments = inviteInstanceId.withGuildExperiments;
      }
      obj8.with_guild_experiments = withGuildExperiments || undefined;
      const request = {
        url: obj6.INVITE(baseCode),
        signal: abortController.signal,
        onRequestCreated() {
          obj6.started = true;
        },
        failImmediatelyWhenRateLimited: null,
        query: null,
        oldFormErrors: true,
        trackedActionData: null,
        rejectWithError: false,
      };
      let prop1;
      if (inviteInstanceId != null) {
        prop1 = inviteInstanceId.failImmediatelyWhenRateLimited;
      }
      request.failImmediatelyWhenRateLimited = prop1;
      request.query = obj8;
      const obj9 = {
        event: tmp(tmp2[10]).NetworkActionNames.INVITE_RESOLVE,
        properties(ok) {
          let body1 = null;
          if (ok.ok) {
            body1 = ok.body;
          }
          const body = ok.body;
          code = undefined;
          if (body != null) {
            code = body.code;
          }
          const obj2 = {
            resolved: ok.ok,
            guild_id: null,
            channel_id: null,
            channel_type: null,
            inviter_id: null,
            code: null,
            input_value: null,
            location: null,
            authenticated: null,
            size_total: null,
            size_online: null,
            destination_user_id: null,
            invite_type: null,
            user_banned: null,
            user_is_member: null,
          };
          let id;
          if (body1 != null) {
            const guild = body1.guild;
            if (guild != null) {
              id = guild.id;
            }
          }
          obj2.guild_id = id;
          let id1;
          if (body1 != null) {
            const channel = body1.channel;
            if (channel != null) {
              id1 = channel.id;
            }
          }
          obj2.channel_id = id1;
          let type;
          if (body1 != null) {
            const channel2 = body1.channel;
            if (channel2 != null) {
              type = channel2.type;
            }
          }
          obj2.channel_type = type;
          let id2;
          if (body1 != null) {
            const inviter = body1.inviter;
            if (inviter != null) {
              id2 = inviter.id;
            }
          }
          obj2.inviter_id = id2;
          obj2.code = abort;
          let inputValue;
          if (obj7 != null) {
            inputValue = obj7.inputValue;
          }
          obj2.input_value = inputValue;
          obj2.location = signal2;
          obj2.authenticated = AuthenticationStore.isAuthenticated();
          let prop;
          if (body1 != null) {
            prop = body1.approximate_member_count;
          }
          obj2.size_total = prop;
          let prop1;
          if (body1 != null) {
            prop1 = body1.approximate_presence_count;
          }
          obj2.size_online = prop1;
          let id3;
          if (body1 != null) {
            const target_user = body1.target_user;
            if (target_user != null) {
              id3 = target_user.id;
            }
          }
          obj2.destination_user_id = id3;
          let STREAM = null;
          if (null != body1) {
            if (body1.target_type === InviteTargetTypes.InviteTargetTypes.STREAM) {
              STREAM = constants2.STREAM;
            } else if (body1.target_type === InviteTargetTypes.InviteTargetTypes.EMBEDDED_APPLICATION) {
              STREAM = constants2.APPLICATION;
            } else {
              const inviteType = InviteTypeUtils.getInviteType(body1);
              if (InviteTypes.FRIEND === inviteType) {
                STREAM = constants2.FRIEND_INVITE;
              } else if (InviteTypes.GROUP_DM === inviteType) {
                STREAM = constants2.GDM_INVITE;
              } else if (InviteTypes.GUILD === inviteType) {
                STREAM = constants2.SERVER_INVITE;
              } else {
                const _String = String;
                STREAM = String(inviteType);
              }
              const tmp3Result = InviteTypeUtils;
            }
          }
          obj2.invite_type = STREAM;
          obj2.user_banned = code === constants3.USER_BANNED;
          let id4;
          if (body1 != null) {
            const guild2 = body1.guild;
            if (guild2 != null) {
              id4 = guild2.id;
            }
          }
          obj2.user_is_member = null != GuildStore.getGuild(id4);
          return TypeUtils.exact(obj2);
        },
      };
      request.trackedActionData = obj9;
      const value2 = tmp4(tmp2[9]).get(request);
      items = [
        value2.then(
          (body) => {
            body = body.body;
            if (null != signal2) {
              let id = null;
              if (null != body.guild) {
                id = body.guild.id;
              }
              const obj = {
                resolved: true,
                guild_id: id,
                channel_id: null,
                channel_type: null,
                inviter_id: null,
                code: null,
                input_value: null,
                location: null,
                authenticated: null,
                size_total: null,
                size_online: null,
                destination_user_id: null,
                invite_type: null,
                user_is_member: null,
                invite_instance_id: null,
              };
              let id1 = null;
              if (null != body.channel) {
                id1 = body.channel.id;
              }
              obj.channel_id = id1;
              let type = null;
              if (null != body.channel) {
                type = body.channel.type;
              }
              obj.channel_type = type;
              let id2 = null;
              if (body.inviter) {
                id2 = body.inviter.id;
              }
              obj.inviter_id = id2;
              obj.code = abort;
              let inputValue;
              if (obj7 != null) {
                inputValue = obj7.inputValue;
              }
              obj.input_value = inputValue;
              obj.location = tmp;
              obj.authenticated = AuthenticationStore.isAuthenticated();
              ({ approximate_member_count: obj.size_total, approximate_presence_count: obj.size_online } = body);
              let id3 = null;
              if (null != body.target_user) {
                id3 = body.target_user.id;
              }
              obj.destination_user_id = id3;
              let STREAM = null;
              if (null != body) {
                if (body.target_type === InviteTargetTypes.InviteTargetTypes.STREAM) {
                  STREAM = constants2.STREAM;
                } else if (body.target_type === InviteTargetTypes.InviteTargetTypes.EMBEDDED_APPLICATION) {
                  STREAM = constants2.APPLICATION;
                } else {
                  const inviteType = InviteTypeUtils.getInviteType(body);
                  if (InviteTypes.FRIEND === inviteType) {
                    STREAM = constants2.FRIEND_INVITE;
                  } else if (InviteTypes.GROUP_DM === inviteType) {
                    STREAM = constants2.GDM_INVITE;
                  } else if (InviteTypes.GUILD === inviteType) {
                    STREAM = constants2.SERVER_INVITE;
                  } else {
                    const _String = String;
                    STREAM = String(inviteType);
                  }
                  const tmp12Result = InviteTypeUtils;
                }
              }
              obj.invite_type = STREAM;
              let id4;
              if (body != null) {
                const guild = body.guild;
                if (guild != null) {
                  id4 = guild.id;
                }
              }
              obj.user_is_member = null != GuildStore.getGuild(id4);
              let inviteInstanceId;
              if (obj7 != null) {
                inviteInstanceId = obj7.inviteInstanceId;
              }
              if (inviteInstanceId == null) {
                inviteInstanceId = null;
              }
              obj.invite_instance_id = inviteInstanceId;
              AnalyticsUtilsDefault.track(constants.INVITE_RESOLVED, obj, { flush: true });
            }
            return { invite: body, code: obj6 };
          },
          (body) => {
            let tmp = null != body.body;
            if (tmp) {
              tmp = body.body.code === constants3.USER_BANNED;
            }
            let started = 429 === body.status;
            const result = InviteErrorUtils.isTransientInviteError(body.status);
            if (started) {
              started = obj6.started;
            }
            if (started) {
              const tmp3Result = inviteLookupCooldown;
              const result1 = tmp3Result.deferAutomaticInviteLookupsFor(
                HTTPUtils.getRateLimitFloorMs(body.headers, body.body),
              );
              const tmp3Result2 = HTTPUtils;
            }
            if (null != signal2) {
              const obj2 = {
                resolved: false,
                code: abort,
                input_value: null,
                location: null,
                authenticated: null,
                user_banned: null,
                error_code: null,
                error_message: null,
              };
              let inputValue;
              if (obj7 != null) {
                inputValue = obj7.inputValue;
              }
              obj2.input_value = inputValue;
              obj2.location = tmp8;
              obj2.authenticated = AuthenticationStore.isAuthenticated();
              obj2.user_banned = tmp;
              body = body.body;
              code = undefined;
              if (body != null) {
                code = body.code;
              }
              obj2.error_code = code;
              const body2 = body.body;
              let message;
              if (body2 != null) {
                message = body2.message;
              }
              obj2.error_message = message;
              AnalyticsUtilsDefault.track(constants.INVITE_RESOLVED, obj2, { flush: true });
            }
            return {
              invite: null,
              code: obj6,
              banned: tmp,
              transient: result,
              status: body.status,
              rateLimitedLocally: !obj6.started,
            };
          },
        ),
        promise,
      ];
      const tmp4Result = tmp4(tmp2[9]);
      obj6.promise = Promise.race(items).finally(() => {
        if (map.get(obj6) === obj6) {
          map.delete(obj6);
        }
        for (const item10012 of tmp4) {
          let stopResult = item10012.stop();
          continue;
        }
        const consumers = obj6.consumers;
        consumers.clear();
      });
      let result1 = map.set(code, obj6);
      return obj6.promise;
    }
  }
  return Promise.resolve({ invite: null, code, cancelled: true });
}
