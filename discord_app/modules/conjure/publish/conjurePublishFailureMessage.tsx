// === Module 11073: conjurePublishFailureMessage ===

// Module 11073 (conjurePublishFailureMessage)
import util from "util" /* 1114 */;
import V8APIError from "V8APIError" /* 1342 */;
import _modDef4499 from "module_4499" /* 4499 */;
import size from "module_2" /* 2 */;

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
    intl2.string(_modDef4499.UXEDPw);
  } else {
    const intl = util.intl;
    intl.string(_modDef4499.gMWZeG);
  }
};
export const PREVIEW_BOT_NOT_INSTALLED_CODE = 20088;
export function conjurePublishSaveErrorMessage(status) {
  status = undefined;
  if (status != null) {
    status = status.status;
  }
  if (typeof status === "number") {
    if (status >= 500) {
      const intl3 = util.intl;
      return intl3.string(_modDef4499.Fi7boI);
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
      trimmed1 = intl2.string(_modDef4499.Fi7boI);
    } catch (err) {
    }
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
        } catch (err) {
        }
      }
    }
    const intl = util.intl;
    return intl.string(_modDef4499.Fi7boI);
  }
}