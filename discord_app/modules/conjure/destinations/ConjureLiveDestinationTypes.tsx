// === Module 11058: ConjureLiveDestinationTypes ===

// Module 11058 (ConjureLiveDestinationTypes)
import size from "module_2" /* 2 */;

let c0 = "conjure://";
const re1 = /^\d{17,20}$/;
const re2 = /^[1-9]\d*$/;
const result = size.fileFinishedImporting("modules/conjure/destinations/ConjureLiveDestinationTypes.tsx");

export const CONJURE_DEEP_LINK_SCHEME = "conjure://";
export function parseConjureDeepLink(str) {
  if (str.startsWith(c0)) {
    const substr = str.slice(10);
    if ("profile_widget" === substr) {
      return { type: "profile_widget" };
    } else if ("bot_dm" === substr) {
      return { type: "bot_dm" };
    } else if ("activity" === substr) {
      return { type: "activity" };
    } else if ("automod" === substr) {
      return { type: "automod" };
    } else if ("overlay" === substr) {
      return { type: "overlay" };
    } else if ("server" === substr) {
      return { type: "server" };
    } else if ("pin" === substr) {
      return { type: "rail_pin" };
    } else if ("settings" === substr) {
      return { type: "settings" };
    } else {
      const index = substr.indexOf("/");
      if (-1 === index) {
        return null;
      } else {
        const substr1 = substr.slice(0, index);
        const substr2 = substr.slice(index + 1);
        if ("app_channel" === substr1) {
          if (re1.test(substr2)) {
            const obj2 = { type: "app_channel", channelId: substr2 };
            let tmp4 = obj2;
          }
          return tmp4;
        }
        if ("voice_channel" === substr1) {
          if (re1.test(substr2)) {
            const obj3 = { type: "voice_channel", channelId: substr2 };
            tmp4 = obj3;
          }
        }
        tmp4 = null;
        if ("patch_notes" === substr1) {
          tmp4 = null;
          if (re2.test(substr2)) {
            const obj = { type: "patch_notes", revision: null };
            const _Number = Number;
            obj.revision = Number(substr2);
            tmp4 = obj;
          }
        }
      }
    }
  } else {
    return null;
  }
}