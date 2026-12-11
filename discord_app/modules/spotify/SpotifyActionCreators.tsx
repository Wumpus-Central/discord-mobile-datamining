// discord_app/modules/spotify/SpotifyActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import PlatformUtils from "../../utils/PlatformUtils.tsx";
import retryAsyncDefault from "../../../discord_common/js/packages/backoff/retryAsync.tsx";
import GameUtilsDefault from "../../utils/GameUtils.native.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import SpotifyProtocolStore from "SpotifyProtocolStore.tsx";

require = fn;
function apiRequest(fn, arg1, arg2, arg3) {
  closure_0 = fn;
  closure_1 = arg1;
  obj = arg3;
  obj = {};
  const merged = Object.assign(arg3);
  obj.headers = { authorization: "Bearer " + arg2 };
  const obj2 = { authorization: "Bearer " + arg2 };
  const promise = fn(obj);
  return fn(obj).then((status) => {
    let rejectResult = status;
    if (202 === status.status) {
      rejectResult = Promise.reject(status);
    }
    return rejectResult;
  }).catch((error) => {
    let tmp = true !== obj.onlyRetryOnAuthorizationErrors;
    if (tmp) {
      tmp = 202 === error.status;
    }
    if (401 === error.status) {
      if (closure_3 > 0) {
        if (202 === error.status) {
          obj = closure_2_0(closure_2_2[4]);
          let timeoutPromiseResult = obj.timeoutPromise(5000);
        } else {
          timeoutPromiseResult = Promise.resolve();
        }
        let nextPromise = timeoutPromiseResult.then(() => closure_2_11(closure_1_1));
        timeoutPromiseResult.then(() => closure_2_11(closure_1_1)).then((body) => {
          closure_0 = closure_1_0;
          closure_1 = closure_1_1;
          closure_3 = closure_1_3 - 1;
          obj = {};
          let merged = Object.assign(closure_1_2);
          obj.headers = { authorization: "Bearer " + body.body.access_token };
          let obj2 = { authorization: "Bearer " + body.body.access_token };
          let promise = closure_1_0(obj);
          return closure_1_0(obj).then((status) => {
            let rejectResult = status;
            if (202 === status.status) {
              rejectResult = Promise.reject(status);
            }
            return rejectResult;
          }).catch((error) => {
            let tmp = true !== obj.onlyRetryOnAuthorizationErrors;
            if (tmp) {
              tmp = 202 === error.status;
            }
            if (401 === error.status) {
              if (closure_3 > 0) {
                if (202 === error.status) {
                  obj = closure_2_0(closure_2_2[4]);
                  let timeoutPromiseResult = obj.timeoutPromise(5000);
                } else {
                  timeoutPromiseResult = Promise.resolve();
                }
                let nextPromise = timeoutPromiseResult.then(() => closure_2_11(closure_1_1));
                timeoutPromiseResult.then(() => closure_2_11(closure_1_1)).then((body) => {
                  closure_0 = closure_1_0;
                  closure_1 = closure_1_1;
                  closure_3 = closure_1_3 - 1;
                  obj = {};
                  let merged = Object.assign(closure_1_2);
                  obj.headers = { authorization: "Bearer " + body.body.access_token };
                  let obj2 = { authorization: "Bearer " + body.body.access_token };
                  let promise = closure_1_0(obj);
                  return closure_1_0(obj).then(/* F93825 */ function() { ... }).catch(/* F93826 */ function() { ... });
                }).then((result) => {
                  closure_0 = result;
                  return new Promise(/* F140918 */ function() { ... });
                });
                let nextPromise1 = timeoutPromiseResult.then(() => closure_2_11(closure_1_1)).then((body) => {
                  closure_0 = closure_1_0;
                  closure_1 = closure_1_1;
                  closure_3 = closure_1_3 - 1;
                  obj = {};
                  let merged = Object.assign(closure_1_2);
                  obj.headers = { authorization: "Bearer " + body.body.access_token };
                  let obj2 = { authorization: "Bearer " + body.body.access_token };
                  let promise = closure_1_0(obj);
                  return closure_1_0(obj).then(/* F93825 */ function() { ... }).catch(/* F93826 */ function() { ... });
                });
              }
            }
            return Promise.reject(error);
          });
        }).then((result) => {
          closure_0 = result;
          return new Promise((arg0) => {
            closure_0 = arg0;
            return setImmediate(() => closure_0(closure_0));
          });
        });
        let nextPromise1 = timeoutPromiseResult.then(() => closure_2_11(closure_1_1)).then((body) => {
          closure_0 = closure_1_0;
          closure_1 = closure_1_1;
          closure_3 = closure_1_3 - 1;
          obj = {};
          let merged = Object.assign(closure_1_2);
          obj.headers = { authorization: "Bearer " + body.body.access_token };
          let obj2 = { authorization: "Bearer " + body.body.access_token };
          let promise = closure_1_0(obj);
          return closure_1_0(obj).then((status) => {
            let rejectResult = status;
            if (202 === status.status) {
              rejectResult = Promise.reject(status);
            }
            return rejectResult;
          }).catch((error) => {
            let tmp = true !== obj.onlyRetryOnAuthorizationErrors;
            if (tmp) {
              tmp = 202 === error.status;
            }
            if (401 === error.status) {
              if (closure_3 > 0) {
                if (202 === error.status) {
                  obj = closure_2_0(closure_2_2[4]);
                  let timeoutPromiseResult = obj.timeoutPromise(5000);
                } else {
                  timeoutPromiseResult = Promise.resolve();
                }
                let nextPromise = timeoutPromiseResult.then(() => closure_2_11(closure_1_1));
                timeoutPromiseResult.then(() => closure_2_11(closure_1_1)).then((body) => {
                  closure_0 = closure_1_0;
                  closure_1 = closure_1_1;
                  closure_3 = closure_1_3 - 1;
                  obj = {};
                  let merged = Object.assign(closure_1_2);
                  obj.headers = { authorization: "Bearer " + body.body.access_token };
                  let obj2 = { authorization: "Bearer " + body.body.access_token };
                  let promise = closure_1_0(obj);
                  return closure_1_0(obj).then(/* F93825 */ function() { ... }).catch(/* F93826 */ function() { ... });
                }).then((result) => {
                  closure_0 = result;
                  return new Promise(/* F140918 */ function() { ... });
                });
                let nextPromise1 = timeoutPromiseResult.then(() => closure_2_11(closure_1_1)).then((body) => {
                  closure_0 = closure_1_0;
                  closure_1 = closure_1_1;
                  closure_3 = closure_1_3 - 1;
                  obj = {};
                  let merged = Object.assign(closure_1_2);
                  obj.headers = { authorization: "Bearer " + body.body.access_token };
                  let obj2 = { authorization: "Bearer " + body.body.access_token };
                  let promise = closure_1_0(obj);
                  return closure_1_0(obj).then(/* F93825 */ function() { ... }).catch(/* F93826 */ function() { ... });
                });
              }
            }
            return Promise.reject(error);
          });
        });
      }
    }
    return Promise.reject(error);
  });
}
function getAccessToken() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_12 = async function _getAccessToken() {
  closure_2 = tmp2;
  closure_1 = tmp5;
  closure_129_0 = closure_0;
  await retryAsyncDefault(asyncGeneratorStep(async () => {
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
            closure_0 = tmp7;
            c3 = 1;
            const HTTP = closure_0(tmp22[5]).HTTP;
            const obj5 = { url: closure_1_8.CONNECTION_ACCESS_TOKEN(constants2.SPOTIFY, closure_2_0), oldFormErrors: true, rejectWithError: false };
            c4 = 2;
            c5 = 1;
            const obj6 = { value: HTTP.get(obj5), done: false };
            return obj6;
          }
        } else if (1 === tmp7) {
          c3 = 0;
          closure_128_0 = tmp22;
          const body = closure_128_0.body;
          let code;
          if (body != null) {
            code = body.code;
          }
          if (code === constants.CONNECTION_REVOKED) {
            const obj7 = { type: "SPOTIFY_ACCOUNT_ACCESS_TOKEN_REVOKE", accountId: closure_129_0 };
            tmp3(tmp22[8]).dispatch(obj7);
            const obj3 = tmp3(tmp22[8]);
          }
          throw closure_128_0;
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          c3 = 0;
          c5 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp22) {
        if (tmp4 === c3) {
          c5 = tmp2;
          throw tmp22;
        } else {
          c4 = tmp;
        }
      }
    }
  }), {
    maxAttempts: Infinity,
    isRetryable(body) {
      body = body.body;
      let code;
      if (body != null) {
        code = body.code;
      }
      let tmp2 = code !== constants.CONNECTION_REVOKED;
      if (tmp2) {
        tmp2 = 429 === body.status;
      }
      return tmp2;
    },
    delayMs() {
      return 0;
    },
    retryAfterMs(headers) {
      const result = Number(headers.headers["retry-after"]) * closure_1_1(closure_1_2[6]).Millis.SECOND;
      let num = 5000;
      if (!isNaN(result)) {
        num = 5000;
        if (0 !== result) {
          num = result;
        }
      }
      return num;
    }
  });
  closure_129_1 = value;
  const access_token = closure_129_1.body.access_token;
  closure_130_1(closure_130_2[8]).dispatch({ type: "SPOTIFY_ACCOUNT_ACCESS_TOKEN", accountId: closure_129_0, accessToken: access_token });
  return closure_129_1;
};
const SpotifyConstants = fn(7778);
({ SPOTIFY_APP_PROTOCOL: hasOwnProperty, SpotifyEndpoints: closure_6 } = SpotifyConstants);
const Constants = fn(1071);
({ AbortCodes: metroImportDefault, Endpoints: closure_8, PlatformTypes: closure_9 } = Constants);
const SpotifyAPI = { get: apiRequest.bind(null, fn(1287).HTTP.get), put: apiRequest.bind(null, fn(1287).HTTP.put) };
const size = fn(2);
let result = size.fileFinishedImporting("modules/spotify/SpotifyActionCreators.tsx");

export { SpotifyAPI };
export { getAccessToken };
export function subscribePlayerStateNotifications(accountId, accessToken, connectionId) {
  closure_0 = accountId;
  importDefault = accessToken;
  dependencyMap = connectionId;
  let num = arg3;
  if (arg3 === undefined) {
    num = 2;
  }
  obj = {
    maxAttempts: Math.max(num, 0) + 1,
    delayMs() {
      return 5000;
    }
  };
  return retryAsyncDefault(() => {
    const request = { url: timestampProducer.NOTIFICATIONS_PLAYER, query: null };
    const query = { connection_id };
    request.query = query;
    return query.put(closure_0, closure_1, request);
  }, obj);
}
export function getProfile(accountId, accessToken) {
  obj = { url: closure_6.PROFILE };
  value = obj.get(accountId, accessToken, obj);
  return value.then((body) => {
    DispatcherDefault.dispatch({ type: "SPOTIFY_PROFILE_UPDATE", accountId, isPremium: "premium" === body.body.product });
    return body;
  });
}
export function getDevices(accountId, accessToken) {
  obj = { url: closure_6.PLAYER_DEVICES };
  value = obj.get(accountId, accessToken, obj);
  return value.then((body) => {
    if (body.body) {
      const obj2 = { type: "SPOTIFY_SET_DEVICES", accountId, devices: body.body.devices };
      DispatcherDefault.dispatch(obj2);
    }
    return body;
  });
}
export function play(accountId, accessToken, sync_id, TRACK, arg4) {
  closure_0 = accountId;
  closure_1 = accessToken;
  const id = sync_id;
  obj = arg4;
  if (arg4 === undefined) {
    obj = {};
  }
  c5 = undefined;
  const PLAYER_OPENResult = closure_6.PLAYER_OPEN(TRACK, sync_id, false);
  const deviceId = obj.deviceId;
  const position = obj.position;
  ({ contextUri, repeat: c5 } = obj);
  let request = { url: closure_6.PLAYER_PLAY, query: { device_id: deviceId }, body: null };
  let tmp3;
  if (null != contextUri) {
    tmp3 = contextUri;
  }
  let obj2 = { context_uri: tmp3, uris: null, offset: null, position_ms: null };
  let tmp4;
  if (null == contextUri) {
    items = [PLAYER_OPENResult];
    tmp4 = items;
  }
  obj2.uris = tmp4;
  let tmp5;
  if (null != contextUri) {
    const obj3 = { uri: PLAYER_OPENResult };
    tmp5 = obj3;
  }
  obj2.offset = tmp5;
  let num = 0;
  if (null != position) {
    num = position;
  }
  obj2.position_ms = num;
  request.body = obj2;
  let putResult = obj.put(accountId, accessToken, request);
  return obj.put(accountId, accessToken, request).then((result) => {
    let putResult = result;
    if (null != c5) {
      const request = { url: timestampProducer.PLAYER_REPEAT, query: null };
      const query = { device_id: deviceId, state: null };
      let str = "off";
      if (tmp2) {
        str = "context";
      }
      query.state = str;
      request.query = query;
      putResult = query.put(closure_0, closure_1, request);
    }
    return putResult;
  }).then((result) => {
    const obj2 = { type: "SPOTIFY_PLAYER_PLAY", id, position: null };
    let num = 0;
    if (null != position) {
      num = position;
    }
    obj2.position = num;
    DispatcherDefault.dispatch(obj2);
    return result;
  });
}
export function pause(accountId, accessToken) {
  obj = { url: timestampProducer.PLAYER_PAUSE };
  return obj.put(accountId, accessToken, obj).then((result) => {
    DispatcherDefault.dispatch({ type: "SPOTIFY_PLAYER_PAUSE" });
    return result;
  });
}
export function fetchIsSpotifyProtocolRegistered() {
  if (!SpotifyProtocolStore.isProtocolRegistered()) {
    if (obj.isDesktop()) {
      GameUtilsDefault.isProtocolRegistered(hasOwnProperty).then((isRegistered) => {
        DispatcherDefault.dispatch({ type: "SPOTIFY_SET_PROTOCOL_REGISTERED", isRegistered });
      });
      const isProtocolRegisteredResult = GameUtilsDefault.isProtocolRegistered(hasOwnProperty);
    }
    obj = PlatformUtils;
  }
}
export function setActiveDevice(accountId, deviceId) {
  DispatcherDefault.dispatch({ type: "SPOTIFY_SET_ACTIVE_DEVICE", accountId, deviceId });
}