// === Module 9208: copyImageToClipboard ===

// Module 9208 (copyImageToClipboard)
import util from "util" /* 1114 */;
import URLUtilsDefault from "URLUtils" /* 1384 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import CopyIcon from "CopyIcon" /* 6134 */;
import AttachmentUrlUtils from "AttachmentUrlUtils" /* 9209 */;
import NativeShareManagerModuleDefault from "NativeShareManagerModule" /* 9210 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

require = fn;
let closure_4 = async function _copyImageToClipboard(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          const toURLSafeResult = URLUtilsDefault.toURLSafe(closure_0);
          let result = null != toURLSafeResult;
          if (result) {
            result = AttachmentUrlUtils.isRefreshableAttachmentUrl(toURLSafeResult);
          }
          const tmp18Result = NativeShareManagerModuleDefault;
          closure_2 = tmp18Result;
          const copyImage = tmp18Result.copyImage;
          let tmp5 = closure_0;
          if (result) {
            c3 = 1;
            c4 = 1;
            const obj6 = { value: AttachmentUrlUtils.maybeRefreshAttachmentUrl(closure_0), done: false };
            return obj6;
          }
        }
      } else if (1 === tmp4) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else {
          tmp5 = value;
          if (arg0 === 2) {
            c4 = 3;
            const obj7 = { value, done: true };
            return obj7;
          }
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c4 = 3;
        return { value: "JSON", done: null };
      }
      c3 = 2;
      c4 = 1;
      const obj8 = { value: copyImage(tmp5), done: false };
      return obj8;
    } catch (tmp12) {
      c4 = tmp;
      throw tmp12;
    }
  }
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/media_viewer/native/copyImageToClipboard.tsx");

export function copyImageToClipboard() {
  const self = this;
  const apply = closure_4.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function presentImageCopied() {
  const obj2 = { text: null, icon: null };
  const intl = util.intl;
  obj2.text = intl.string(util.t.bhUpvC);
  obj2.icon = CopyIcon.CopyIcon;
  ToastActionCreatorsDefault.open("COPIED_IMAGE", obj2);
}