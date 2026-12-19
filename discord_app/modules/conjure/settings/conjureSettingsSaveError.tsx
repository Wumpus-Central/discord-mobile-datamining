// discord_app/modules/conjure/settings/conjureSettingsSaveError.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4434 from "../intl/ConjureUntranslated.messages.js";
import size from "../../../../_runtime/metro/00002__.js";

function parseConjureSettingsSaveError(detail, arr) {
  if (detail instanceof prototype) {
    if (null != detail.detail) {
      const match = re3.exec(detail.detail);
      if (null != match) {
        closure_0 = tmp3;
        let found;
        if (arr != null) {
          found = arr.find((key) => key.key === closure_0);
        }
        if (null != found) {
          const detail1 = detail.detail;
          const _HermesInternal = HermesInternal;
          detail = '"' + found.label + '"' + detail1.slice(match[0].length - 1);
        } else {
          detail = detail.detail;
        }
        const obj2 = { message: detail, fieldKey: match[1] };
        return obj2;
      } else {
        const obj = { message: detail.detail, fieldKey: null };
        return obj;
      }
    }
  }
  const obj3 = { message: null, fieldKey: null };
  const intl = util.intl;
  obj3.message = intl.string(_modDef4434["A5TC+K"]);
  return obj3;
}
const re3 = /^(?:secret )?"([A-Z][A-Z0-9_]{0,63})" /;
const prototype = function ConjureSettingsSaveError(status, detail) {
  const tmp3 = new tmp(concat(status, ")"), tmp2, concat);
  tmp3.status = status;
  tmp3.detail = detail;
  return tmp3;
}.prototype;
class prototype extends Error {}
const result = size.fileFinishedImporting("modules/conjure/settings/conjureSettingsSaveError.tsx");

export const ConjureSettingsSaveError = prototype;
export { parseConjureSettingsSaveError };
export function conjureSettingsSaveErrorMessage(detail, arr) {
  return parseConjureSettingsSaveError(detail, arr).message;
}
