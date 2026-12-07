// discord_app/modules/premium/file_upload/EclairAnnouncementUtils.tsx
import util from "../../../intl/index.native.tsx";
import PremiumConstants from "../PremiumConstants.tsx";
import _modDef2978 from "NitroFileUpload.messages.js";
import _modDef3010 from "Heron.messages.js";
import dismissible_content from "../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import DismissibleContentUnsafeUtils from "../../dismissible_content/DismissibleContentUnsafeUtils.tsx";
import FileSizeUtils from "../../../utils/FileSizeUtils.tsx";
import EclairAnnouncementVariant from "EclairAnnouncementVariant.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const MAX_ECLAIR_SIZE = PremiumConstants.MAX_ECLAIR_SIZE;
let result = size.fileFinishedImporting("modules/premium/file_upload/EclairAnnouncementUtils.tsx");

export function dismissEclairAnnouncementAfterUpsellAction() {
  const result = DismissibleContentUnsafeUtils.UNSAFE_markDismissibleContentAsDismissed(
    dismissible_content.DismissibleContent.ECLAIR_ANNOUNCEMENT,
  );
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
