// === Module 19778: EclairAnnouncementUtils ===

// Module 19778 (EclairAnnouncementUtils)
import util from "util" /* 1113 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef2980 from "module_2980" /* 2980 */;
import _modDef3012 from "module_3012" /* 3012 */;
import dismissible_content from "dismissible_content" /* 5021 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5221 */;
import FileSizeUtils from "FileSizeUtils" /* 5870 */;
import EclairAnnouncementVariant from "EclairAnnouncementVariant" /* 19779 */;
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
    obj2.title = intl3.formatToPlainString(_modDef3012.BZm6pe, obj3);
    const intl4 = util.intl;
    const obj4 = { maxSize: formatSizeResult };
    obj2.body = intl4.formatToPlainString(_modDef3012.IEqWmf, obj4);
    let obj5 = obj2;
  } else {
    obj5 = { title: null, body: null };
    const intl = util.intl;
    obj5.title = intl.string(_modDef2980["Uty2/X"]);
    const intl2 = util.intl;
    const obj6 = { maxSize: formatSizeResult };
    obj5.body = intl2.formatToPlainString(_modDef3012.Z8GK4c, obj6);
  }
  return obj5;
}