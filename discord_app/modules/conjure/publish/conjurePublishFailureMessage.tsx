// discord_app/modules/conjure/publish/conjurePublishFailureMessage.tsx
import util from "../../../intl/index.native.tsx";
import V8APIError from "../../../../discord_common/js/packages/http-utils/V8APIError.tsx";
import _modDef4379 from "../intl/ConjureUntranslated.messages.js";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishFailureMessage.tsx");

export default function conjurePublishFailureMessage(detail) {
  let trimmed;
  if (detail.detail != null) {
    trimmed = str.trim();
  }
  if (null != trimmed) {
    if ("" !== trimmed) {
      return trimmed;
    }
  }
  if (20088 === detail.code) {
    const intl2 = util.intl;
    intl2.string(_modDef4379.UXEDPw);
  } else {
    const intl = util.intl;
    intl.string(_modDef4379.gMWZeG);
  }
}
export const PREVIEW_BOT_NOT_INSTALLED_CODE = 20088;
export function conjurePublishSaveErrorMessage(status) {
  status = undefined;
  if (status != null) {
    status = status.status;
  }
  if (typeof status === "number") {
    if (status >= 500) {
      const intl3 = util.intl;
      return intl3.string(_modDef4379.Fi7boI);
    }
  }
  if (status instanceof V8APIError.APIError) {
    try {
      const anyErrorMessageAndField = status.getAnyErrorMessageAndField();
      let trimmed;
      if (anyErrorMessageAndField != null) {
        if (anyErrorMessageAndField.error != null) {
          trimmed = str4.trim();
        }
      }
      if (null != trimmed) {
        if ("" !== tmp16) {
          return trimmed;
        }
      }
      if (typeof status.message === "string") {
        if ("" !== str8.trim()) {
          let trimmed1 = status.message.trim();
        }
        return trimmed1;
      }
      const intl2 = util.intl;
      trimmed1 = intl2.string(_modDef4379.Fi7boI);
    } catch (err) {}
  } else {
    let body;
    if (status != null) {
      body = status.body;
    }
    if (null != body) {
      if (typeof body === "object") {
        try {
          const obj = { body, status: null };
          let num = 400;
          if (typeof status === "number") {
            num = status;
          }
          obj.status = num;
          const aPIError = new V8APIError.APIError(obj);
          const anyErrorMessageAndField1 = aPIError.getAnyErrorMessageAndField();
          let trimmed2;
          if (anyErrorMessageAndField1 != null) {
            if (anyErrorMessageAndField1.error != null) {
              trimmed2 = str.trim();
            }
          }
          if (null != trimmed2) {
            if ("" !== tmp11) {
              return trimmed2;
            }
          }
          if (typeof body.message === "string") {
            if ("" !== str3.trim()) {
              return str3.trim();
            }
          }
        } catch (err) {}
      }
    }
    const intl = util.intl;
    return intl.string(_modDef4379.Fi7boI);
  }
}
