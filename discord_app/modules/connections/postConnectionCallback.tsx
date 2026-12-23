// === Module 7771: postConnectionCallback ===

// Module 7771 (postConnectionCallback)
import HTTPUtils from "HTTPUtils" /* 1289 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

({ Endpoints: c2, FRIEND_SYNC_PLATFORM_TYPES: c3 } = Constants);
const result = size.fileFinishedImporting("modules/connections/postConnectionCallback.tsx");

export function postConnectionCallback(provider, friend_sync) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  const HTTP = HTTPUtils.HTTP;
  const request = { url: React2.CONNECTIONS_CALLBACK(provider), body: null, oldFormErrors: true, rejectWithError: null };
  const obj = {};
  const merged = Object.assign(friend_sync);
  obj.insecure = flag;
  friend_sync = friend_sync.friend_sync;
  if (friend_sync == null) {
    friend_sync = set.has(provider);
  }
  obj.friend_sync = friend_sync;
  request.body = obj;
  request.rejectWithError = HTTPUtils.rejectWithMigratedError();
  return HTTP.post(request);
}