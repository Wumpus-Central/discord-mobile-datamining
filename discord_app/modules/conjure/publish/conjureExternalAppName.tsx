// discord_app/modules/conjure/publish/conjureExternalAppName.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const re3 = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;
const re4 = /^vibe-conjuring-[1-9][0-9]{0,19}$/;
const re5 = /^([a-z][a-z0-9+.-]*):\/\//i;
const re6 = /^([a-z0-9-]+)\.vibeyard\.tools$/;
const re7 = /^(?:\/[A-Za-z0-9_~-][A-Za-z0-9._~-]*)*\/?$/;
const result = size.fileFinishedImporting("modules/conjure/publish/conjureExternalAppName.tsx");

export const CONJURE_EXTERNAL_APP_NAME_MAX_LENGTH = 343;
export const CONJURE_EXTERNAL_APP_NAME_PLACEHOLDER = "my-app";
export function parseConjureVibeyardLinkInput(str) {
  const trimmed = str.trim();
  const match = re5.exec(trimmed);
  if (null != match) {
    if ("https" !== match[1].toLowerCase()) {
      return { ok: false, reason: "invalid_url" };
    }
  }
  let substr = trimmed;
  if (null != match) {
    substr = trimmed.slice(match[0].length);
  }
  const searchResult = substr.search(/[/?#]/);
  let str3 = substr;
  if (-1 !== searchResult) {
    str3 = substr.slice(0, searchResult);
  }
  let formatted = str3.toLowerCase();
  let str4 = "/";
  if (-1 !== searchResult) {
    str4 = substr.slice(searchResult);
  }
  if (null != match) {
    const match1 = re6.exec(formatted);
    if (null == match1) {
      return { ok: false, reason: "invalid_url" };
    } else {
      let arr3 = match1[1];
    }
  } else {
    arr3 = formatted;
  }
  if (re3.test(arr3)) {
    if (re4.test(arr3)) {
      let obj = { ok: false, reason: "conjuring_app" };
    } else {
      if (str4.length <= 256) {
        if (re7.test(str4)) {
          obj = { ok: true, app: arr3, path: str4, normalizedInput: trimmed, suggestedProjectName: null };
          let str7 = arr3;
          if (arr3.startsWith("vibe-")) {
            const diff = arr3.length - 5;
            str7 = arr3;
            if (diff >= ConjureProjectTypes.MIN_PROJECT_NAME_LENGTH) {
              str7 = arr3.slice(5);
            }
          }
          const parts = str7.split("-");
          const found = parts.filter((item) => "" !== item);
          const mapped = found.map((arr) => {
            const formatted = arr[0].toUpperCase();
            return formatted + arr.slice(1);
          });
          const trimmed1 = mapped.join(" ").trim();
          if (trimmed1.length >= ConjureProjectTypes.MIN_PROJECT_NAME_LENGTH) {
            let substr1 = trimmed1.slice(0, ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH);
          } else {
            substr1 = arr3.slice(0, ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH);
          }
          obj.suggestedProjectName = substr1;
          const str10 = mapped.join(" ");
        }
      }
      obj = { ok: false, reason: "invalid_path" };
    }
  } else {
    return { ok: false, reason: "invalid_app_name" };
  }
}
export function conjureVibeyardLinkErrorMessage(reason) {
  if ("invalid_url" === reason) {
    const intl4 = util.intl;
    return intl4.string(_modDef4499["8ANI4O"]);
  } else if ("invalid_app_name" === reason) {
    const intl3 = util.intl;
    return intl3.string(_modDef4499.bEbFoO);
  } else if ("conjuring_app" === reason) {
    const intl2 = util.intl;
    return intl2.string(_modDef4499["+QrtrK"]);
  } else if ("invalid_path" === reason) {
    const intl = util.intl;
    return intl.string(_modDef4499["74yo/H"]);
  }
}
