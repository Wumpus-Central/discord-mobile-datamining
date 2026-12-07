// === Module 19765: EclairAnnouncementUtils ===

// Module 19765 (EclairAnnouncementUtils)
import util from "util" /* 1113 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef2978 from "module_2978" /* 2978 */;
import _modDef3010 from "module_3010" /* 3010 */;
import dismissible_content from "dismissible_content" /* 5019 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5218 */;
import FileSizeUtils from "FileSizeUtils" /* 5867 */;
import EclairAnnouncementVariant from "EclairAnnouncementVariant" /* 19766 */;
import size from "module_2" /* 2 */;

const MAX_ECLAIR_SIZE = PremiumConstants.MAX_ECLAIR_SIZE;
let result = size.fileFinishedImporting("modules/premium/file_upload/EclairAnnouncementUtils.tsx");

export function dismissEclairAnnouncementAfterUpsellAction() {
  const result = DismissibleContentUnsafeUtils.UNSAFE_markDismissibleContentAsDismissed(dismissible_content.DismissibleContent.ECLAIR_ANNOUNCEMENT);
}
export function getEclairAnnouncementCopy(SUBSCRIBER) {
  const formatSizeResult = FileSizeUtils.formatSize(MAX_ECLAIR_SIZE / 1024, { useKibibytes: true, useSpace: false });
  if (SUBSCRIBER === EclairAnnouncementVariant.EclairAnnouncementVariant.SUBSCRIBER) {
    const obj2 = { title: null, body: null };
    const intl3 = util.intl;
    const obj3 = { maxSize: formatSizeResult };
    obj2.title = intl3.formatToPlainString(_modDef3010.BZm6pe, obj3);
    const intl4 = util.intl;
    const obj4 = { maxSize: formatSizeResult };
    obj2.body = intl4.formatToPlainString(_modDef3010.IEqWmf, obj4);
    let obj5 = obj2;
  } else {
    obj5 = { title: null, body: null };
    const intl = util.intl;
    obj5.title = intl.string(_modDef2978["Uty2/X"]);
    const intl2 = util.intl;
    const obj6 = { maxSize: formatSizeResult };
    obj5.body = intl2.formatToPlainString(_modDef3010.Z8GK4c, obj6);
  }
  return obj5;
}