// === Module 18978: conjurePendingViewPlacement ===

// Module 18978 (conjurePendingViewPlacement)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/views/conjurePendingViewPlacement.tsx");

export function conjurePendingViewPlacementDiffers(views, pending, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.personal;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = null != views && null != pending;
  if (tmp) {
    let tmp2 = pending.activity !== views.mounts.activity;
    if (!tmp2) {
      let tmp3 = !flag;
      if (!flag) {
        tmp3 = pending.voiceChannel !== views.mounts.voiceChannel;
      }
      tmp2 = tmp3;
    }
    tmp = tmp2;
  }
  return tmp;
}