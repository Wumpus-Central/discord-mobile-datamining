// === Module 6682: CopyRefreshV3Split ===

// Module 6682 (CopyRefreshV3Split)
import util from "util" /* 1113 */;
import CopyRefreshV2Locale from "CopyRefreshV2Locale" /* 6683 */;
import size from "module_2" /* 2 */;

let c2 = false;
const result = size.fileFinishedImporting("modules/copy_experiments/copy_refresh_v2/CopyRefreshV3Split.tsx");

export function enableCopyRefreshV3Splits() {
  c2 = true;
}
export function pickCopyRefreshV3Split(AbxKtv, Cqw_LE) {
  let tmp = AbxKtv;
  if (c2) {
    tmp = AbxKtv;
    if (util.intl.currentLocale === CopyRefreshV2Locale.COPY_REFRESH_V2_LOCALE) {
      tmp = Cqw_LE;
    }
  }
  return tmp;
}
export function getCopyRefreshV3SplitOverride(arg0) {
  let tmp;
  if (c2) {
    if (util.intl.currentLocale === CopyRefreshV2Locale.COPY_REFRESH_V2_LOCALE) {
      tmp = arg0;
    }
  }
  return tmp;
}