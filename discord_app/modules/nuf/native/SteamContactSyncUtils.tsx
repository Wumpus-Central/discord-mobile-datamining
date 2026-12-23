// discord_app/modules/nuf/native/SteamContactSyncUtils.tsx
import Constants from "../../../Constants.tsx";
import _modDef2178 from "../../../../_runtime/metro/02178__.js";
import size from "../../../../_runtime/metro/00002__.js";

const RelationshipTypes = Constants.RelationshipTypes;
const result = size.fileFinishedImporting("modules/nuf/native/SteamContactSyncUtils.tsx");

export function shouldShowSteamContactSyncHeaderSkip(status, arg1) {
  let tmp = arg1;
  if (!arg1) {
    let tmp3 = "ok" !== status;
    if (tmp3) {
      tmp3 = "synced" !== status;
    }
    tmp = tmp3;
  }
  return tmp;
}
export function getSteamContactSyncSecondaryCompletionReason(status, size) {
  if ("intro" !== status) {
    if ("not_connected" !== status) {
      if ("linking" !== status) {
        if ("private" !== status) {
          if ("failed" !== status) {
            if ("settings_failed" !== status) {
              if ("synced" !== status) {
                let str7 = "continue_without_adding";
                if (size > 0) {
                  str7 = "continue";
                }
                return str7;
              }
            }
          }
        }
        return "continue_from_error";
      }
    }
  }
  return "skip";
}
export function countSteamContactSyncAddableFriends(first3, sent, fn) {
  let num = 0;
  const iter = first3[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let hasItem = sent.has(nextResult);
    if (!hasItem) {
      hasItem = fn(tmp2) !== RelationshipTypes.NONE;
    }
    if (!hasItem) {
      num = num + 1;
    }
    continue;
  }
  return num;
}
export function findSteamMatch(steam_matches, id) {
  closure_0 = id;
  if (Array.isArray(steam_matches)) {
    const found = steam_matches.find((suggested_user_id) => {
      let tmp = null != suggested_user_id && typeof suggested_user_id === "object";
      if (tmp) {
        const _Array = Array;
        tmp = !Array.isArray(suggested_user_id);
      }
      if (tmp) {
        tmp = suggested_user_id.suggested_user_id === closure_0;
      }
      return tmp;
    });
    if (null != found) {
      const obj = {
        suggested_user_id: id,
        steam_name: null,
        friend_since: null,
        steam_avatar_url: null,
        steam_display_name: null,
      };
      let tmp3 = null;
      if (typeof found.steam_name === "string") {
        const str5 = str.trim();
        let tmp4 = null;
        if (str7.trim().length > 0) {
          tmp4 = str5;
        }
        tmp3 = tmp4;
        str7 = str5.replace(/[\u061C\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "");
      }
      obj.steam_name = tmp3;
      let tmp5 = null;
      if (typeof found.friend_since === "string") {
        const str8 = str2.trim();
        let tmp6 = null;
        if (str10.trim().length > 0) {
          tmp6 = str8;
        }
        tmp5 = tmp6;
        str10 = str8.replace(/[\u061C\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "");
      }
      obj.friend_since = tmp5;
      let tmp7 = null;
      if (typeof found.steam_avatar_url === "string") {
        const str11 = str3.trim();
        let tmp8 = null;
        if (str13.trim().length > 0) {
          tmp8 = str11;
        }
        tmp7 = tmp8;
        str13 = str11.replace(/[\u061C\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "");
      }
      obj.steam_avatar_url = tmp7;
      let tmp9 = null;
      if (typeof found.steam_display_name === "string") {
        const str14 = str4.trim();
        let tmp10 = null;
        if (str16.trim().length > 0) {
          tmp10 = str14;
        }
        tmp9 = tmp10;
        str16 = str14.replace(/[\u061C\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "");
      }
      obj.steam_display_name = tmp9;
      return obj;
    }
  }
}
export function getDiscordMatchIdentity(suggested_user) {
  let username = null;
  if (typeof suggested_user.username === "string") {
    const str3 = str.trim();
    let tmp2 = null;
    if (str5.trim().length > 0) {
      tmp2 = str3;
    }
    username = tmp2;
    str5 = str3.replace(/[\u061C\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "");
  }
  let name = null;
  if (typeof suggested_user.global_name === "string") {
    const str6 = str2.trim();
    let tmp4 = null;
    if (str8.trim().length > 0) {
      tmp4 = str6;
    }
    name = tmp4;
    str8 = str6.replace(/[\u061C\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "");
  }
  if (name == null) {
    name = username;
  }
  return { name, username };
}
export function getSteamMatchIdentity(match, arg1) {
  let tmp = arg1;
  if (arg1 === undefined) {
    tmp = null;
  }
  let steam_avatar_url;
  if (match != null) {
    steam_avatar_url = match.steam_avatar_url;
  }
  let tmp3 = null;
  if (typeof steam_avatar_url === "string") {
    const str3 = steam_avatar_url.trim();
    let tmp4 = null;
    if (str5.trim().length > 0) {
      tmp4 = str3;
    }
    tmp3 = tmp4;
    str5 = str3.replace(/[\u061C\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "");
  }
  let tmp5 = null;
  if (tmp3 !== tmp) {
    tmp5 = tmp3;
  }
  let steam_display_name;
  if (match != null) {
    steam_display_name = match.steam_display_name;
  }
  let tmp7 = null;
  if (typeof steam_display_name === "string") {
    const str6 = steam_display_name.trim();
    let tmp8 = null;
    if (str8.trim().length > 0) {
      tmp8 = str6;
    }
    tmp7 = tmp8;
    str8 = str6.replace(/[\u061C\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "");
  }
  let steam_name;
  if (match != null) {
    steam_name = match.steam_name;
  }
  let tmp10 = null;
  if (typeof steam_name === "string") {
    const str9 = steam_name.trim();
    let tmp11 = null;
    if (str11.trim().length > 0) {
      tmp11 = str9;
    }
    tmp10 = tmp11;
    str11 = str9.replace(/[\u061C\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "");
  }
  let friend_since;
  if (match != null) {
    friend_since = match.friend_since;
  }
  let tmp13 = null;
  if (typeof friend_since === "string") {
    const str12 = friend_since.trim();
    let tmp14 = null;
    if (str14.trim().length > 0) {
      tmp14 = str12;
    }
    tmp13 = tmp14;
    str14 = str12.replace(/[\u061C\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "");
  }
  let parseZoneResult = null;
  if (null == tmp7) {
    parseZoneResult = null;
    if (null != tmp13) {
      parseZoneResult = _modDef2178.parseZone(tmp13, _modDef2178.ISO_8601, true);
    }
  }
  let isValidResult;
  if (parseZoneResult != null) {
    isValidResult = parseZoneResult.isValid();
  }
  let formatResult = null;
  if (isValidResult) {
    const utcResult = parseZoneResult.utc();
    formatResult = parseZoneResult.utc().locale("en").format("MMM YYYY");
    const localeResult = parseZoneResult.utc().locale("en");
  }
  return {
    avatarURL: tmp5,
    displayName: tmp7,
    username: tmp10,
    friendSince: formatResult,
    hasIdentity: null != tmp5 || null != tmp7 || null != tmp10 || null != formatResult,
  };
}
export function getSteamContactSyncFocusRef(status, ref1, ref2) {
  if ("not_connected" === status) {
    let tmp = ref2;
  } else {
    tmp = ref1;
  }
  return tmp;
}
export function shouldAnnounceSteamContactSyncStatus(status, arg1, size) {
  let tmp = "intro" !== status;
  if (tmp) {
    let tmp2 = arg1;
    if (arg1) {
      let tmp3 = "sending" === status;
      if (!tmp3) {
        let tmp4 = "ok" === status;
        if (tmp4) {
          tmp4 = size > 0;
        }
        tmp3 = tmp4;
      }
      tmp2 = tmp3;
    }
    tmp = !tmp2;
  }
  return tmp;
}
