// discord_app/modules/conjure/connection/conjureLocalDev.tsx
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/connection/conjureLocalDev.tsx");

export function isConjureLocalDev() {
  const _location = window.location;
  let origin;
  if (_location != null) {
    origin = _location.origin;
  }
  if ("http://localhost:3333" !== origin) {
    if ("http://127.0.0.1:3333" !== origin) {
      return false;
    }
  }
  const tmp2 = (function apiEndpointHostname() {
    let str = window.GLOBAL_ENV.API_ENDPOINT;
    if (str == null) {
      str = "";
    }
    let combined = str;
    if (str.startsWith("//")) {
      const _HermesInternal = HermesInternal;
      combined = "http:" + str;
    }
    try {
      const _URL = URL;
      const uRL = new URL(combined);
      return uRL.hostname;
    } catch (err) {
      return tmp;
    }
  })();
  let tmp3 = "localhost" === tmp2;
  if (!tmp3) {
    tmp3 = "127.0.0.1" === tmp2;
  }
  return tmp3;
}
export function getConjureTunnelWorkerOrigin() {
  return null;
}
