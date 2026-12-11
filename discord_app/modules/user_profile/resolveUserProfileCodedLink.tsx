// discord_app/modules/user_profile/resolveUserProfileCodedLink.tsx
import BackoffDefault from "../../../discord_common/js/packages/backoff/Backoff.tsx";
import DurationsDefault from "../../utils/Durations.tsx";
import maybeFetchUserProfile from "maybeFetchUserProfile.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import ChannelStore from "../../stores/ChannelStore.tsx";
import UserProfileStore from "UserProfileStore.tsx";
import Dispatcher from "../../Dispatcher.tsx";

const require = globalThis.__r;
const maybeFetchUserProfileDefault = maybeFetchUserProfile;

require = fn;
function canStartLookup(windowStart, id) {
  let num = 0;
  if (Date.now() - windowStart.windowStart < closure_6) {
    num = windowStart.lookupCount;
  }
  let tmp = num < 50;
  if (tmp) {
    const _Date = Date;
    tmp = Date.now() >= windowStart.pausedUntil;
  }
  if (tmp) {
    tmp = !maybeFetchUserProfile.hasRecentProfileFetchFailure(UserProfileStore.getUserProfile(id));
  }
  return tmp;
}
let closure_11 = async function _runLookup(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  c4 = 0;
  c7 = 0;
  c6 = 0;
  return (async (arg0, value, arg2) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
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
        c7 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp4;
            closure_131_0 = closure_0;
            closure_131_1 = undefined;
            if (canStartLookup(closure_0, closure_1)) {
              closure_131_1 = (function reserveLookup(windowStart) {
                let num = 0;
                if (Date.now() - windowStart.windowStart < closure_1_6) {
                  num = windowStart.lookupCount;
                }
                if (0 === num) {
                  const _Date = Date;
                  windowStart.windowStart = Date.now();
                  windowStart.lookupCount = 0;
                }
                windowStart.lookupCount = windowStart.lookupCount + 1;
                return windowStart.windowStart;
              })(closure_0);
              c6 = 1;
              const obj4 = { guildId, withMutualGuilds: true, withMutualFriends: true };
              c4 = 2;
              c7 = 1;
              const obj5 = { value: maybeFetchUserProfileDefault(closure_1, undefined, obj4), done: false };
              return obj5;
            }
          }
        } else {
          if (1 === tmp7) {
            c6 = 0;
            (function pauseAfterRateLimit(rateLimitBackoff, arg1) {
              let _Math = arg1;
              let bound = guildId;
              if (arg1 instanceof closure_1_0(guildId[7]).HTTPResponseError) {
                if (tmpResult.isRateLimitedStatus(_Math.status)) {
                  if (null != _Math.retryAfter) {
                    let result = _Math.retryAfter * closure_1_1(bound[3]).Millis.SECOND;
                  } else {
                    rateLimitBackoff = rateLimitBackoff.rateLimitBackoff;
                    result = rateLimitBackoff.fail();
                  }
                  const _Date = Date;
                  const _Math2 = Math;
                  const timestamp = Date.now();
                  _Math = Math;
                  bound = Math.max(rateLimitBackoff.pausedUntil, timestamp + Math.min(result, closure_1_8));
                  rateLimitBackoff.pausedUntil = bound;
                }
                tmpResult = closure_1_0(bound[7]);
              }
            })(closure_131_0, closure_5);
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 !== 2) {
            if (value) {
              let rateLimitBackoff = tmp9.rateLimitBackoff;
              rateLimitBackoff.succeed();
            } else {
              (function releaseLookup(windowStart, arg1) {
                let tmp = windowStart.windowStart === arg1;
                if (tmp) {
                  tmp = windowStart.lookupCount > 0;
                }
                if (tmp) {
                  windowStart.lookupCount = windowStart.lookupCount - 1;
                }
              })(tmp9, closure_131_1);
            }
            c6 = 0;
          }
          c6 = 0;
          c7 = 3;
          obj = { value, done: true };
          return obj;
        }
        c7 = 3;
      } catch (tmp20) {
        closure_5 = tmp20;
        if (tmp3 === c6) {
          c7 = tmp2;
          throw tmp20;
        } else {
          c4 = tmp;
        }
      }
    }
  })();
};
let closure_6 = 10 * DurationsDefault.Millis.MINUTE;
const MINUTE = DurationsDefault.Millis.MINUTE;
const HOUR = DurationsDefault.Millis.HOUR;
let obj = {
  controller: null,
  lookupCount: 0,
  windowStart: 0,
  pausedUntil: 0,
  rateLimitBackoff: null,
  pendingLookupKeys: null,
};
let abortController = new AbortController();
obj.controller = abortController;
obj.rateLimitBackoff = new BackoffDefault(MINUTE, HOUR);
let tmp3 = new BackoffDefault(MINUTE, HOUR);
obj.pendingLookupKeys = new Set();
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  const controller = obj.controller;
  controller.abort();
  obj = {
    controller: null,
    lookupCount: 0,
    windowStart: 0,
    pausedUntil: 0,
    rateLimitBackoff: null,
    pendingLookupKeys: null,
  };
  const abortController = new AbortController();
  obj.controller = abortController;
  obj.rateLimitBackoff = new BackoffDefault(MINUTE, HOUR);
  const tmp3 = new BackoffDefault(MINUTE, HOUR);
  obj.pendingLookupKeys = new Set();
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/resolveUserProfileCodedLink.tsx");

export default function resolveUserProfileCodedLink(id, arg1) {
  _require = id;
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  let str2;
  let combined;
  asyncGeneratorStep = undefined;
  if (!flag) {
    str2 = undefined;
    if (null != arg1) {
      const channel = ChannelStore.getChannel(arg1);
      let guild_id;
      if (channel != null) {
        guild_id = channel.guild_id;
      }
      str2 = guild_id;
    }
    if (str2 == null) {
      str2 = "";
    }
    const _HermesInternal = HermesInternal;
    combined = "" + id + ":" + str2;
    asyncGeneratorStep = obj;
    let pendingLookupKeys = obj.pendingLookupKeys;
    const hasItem = pendingLookupKeys.has(combined);
    let tmp12 = !hasItem;
    if (!hasItem) {
      const _Date = Date;
      let num = 0;
      if (Date.now() - tmp10.windowStart < closure_6) {
        num = tmp10.lookupCount;
      }
      let tmp14 = num < 50;
      if (tmp14) {
        const _Date2 = Date;
        tmp14 = Date.now() >= tmp10.pausedUntil;
      }
      if (tmp14) {
        tmp14 = !require("maybeFetchUserProfile").hasRecentProfileFetchFailure(UserProfileStore.getUserProfile(id));
        let obj2 = require("maybeFetchUserProfile");
      }
      tmp12 = tmp14;
    }
    if (tmp12) {
      let pendingLookupKeys2 = tmp10.pendingLookupKeys;
      pendingLookupKeys2.add(combined);
      let obj3 = require("utils/FunctionUtils");
      obj3.ignoreErrors(
        require("codedLinkQueue").queueMessageLinkFetch(
          asyncGeneratorStep(async () => {
            if (c4 === 2) {
              c4 = 3;
              throw new TypeError("Generator functions may not be called on executing generators");
            } else if (tmp6 === 3) {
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
                c4 = 2;
                if (0 === c1) {
                  if (arg0 === 1) {
                    c4 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c4 = 3;
                    const obj3 = { value, done: true };
                    return obj3;
                  } else {
                    closure_0 = tmp3;
                    c3 = 1;
                    c1 = 2;
                    c4 = 1;
                    const obj4 = {
                      value: (function runLookup() {
                        const self = this;
                        const apply = closure_1_11.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      })(closure_3, closure_0, str2),
                      done: false,
                    };
                    return obj4;
                  }
                } else if (1 === tmp7) {
                  c3 = 0;
                  const pendingLookupKeys3 = closure_128_3.pendingLookupKeys;
                  pendingLookupKeys3.delete(closure_128_2);
                  throw closure_2;
                } else if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 0;
                  const pendingLookupKeys2 = closure_128_3.pendingLookupKeys;
                  pendingLookupKeys2.delete(closure_128_2);
                  c4 = 3;
                  obj = { value, done: true };
                  return obj;
                } else {
                  c3 = 0;
                  const pendingLookupKeys = closure_128_3.pendingLookupKeys;
                  pendingLookupKeys.delete(closure_128_2);
                  c4 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                }
              } catch (tmp25) {
                closure_2 = tmp25;
                if (tmp4 === c3) {
                  c4 = tmp2;
                  throw tmp25;
                } else {
                  c1 = tmp;
                }
              }
            }
          }),
          tmp10.controller.signal,
        ),
      );
      let obj4 = require("codedLinkQueue");
    }
  } else {
    obj = require("UserProfileEmbedRenderingMobileExperiment");
  }
}
