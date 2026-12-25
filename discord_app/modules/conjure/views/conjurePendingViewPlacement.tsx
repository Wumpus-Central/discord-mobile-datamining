// === Module 19556: conjurePendingViewPlacement ===

// Module 19556 (conjurePendingViewPlacement)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/views/conjurePendingViewPlacement.tsx");

export function conjurePendingViewPlacementDiffers(views1, pendingPlacement, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.personal;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = null != views1 && null != pendingPlacement;
  if (tmp) {
    let tmp2 = pendingPlacement.activity !== views1.mounts.activity;
    if (!tmp2) {
      let tmp3 = !flag;
      if (!flag) {
        tmp3 = pendingPlacement.voiceChannel !== views1.mounts.voiceChannel;
      }
      tmp2 = tmp3;
    }
    tmp = tmp2;
  }
  return tmp;
}