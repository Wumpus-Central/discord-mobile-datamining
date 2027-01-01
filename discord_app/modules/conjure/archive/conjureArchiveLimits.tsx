// discord_app/modules/conjure/archive/conjureArchiveLimits.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureAttachmentTypes from "../chat/ConjureAttachmentTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let c3 = 67108864;
const re4 = /\.(?:zip|tar|tar\.gz|tgz|tar\.bz2|tar\.xz)$/i;
const result = size.fileFinishedImporting("modules/conjure/archive/conjureArchiveLimits.tsx");

export const CONJURE_MAX_IMPORT_ARCHIVE_BYTES = 67108864;
export const CONJURE_IMPORT_ARCHIVE_EXTENSIONS = ["zip", "tar", "gz", "tgz", "bz2", "xz"];
export function isConjureArchiveFileName(name) {
  return re4.test(name.trim());
}
export function describeConjureArchiveSizeRejection(size) {
  let formatToPlainStringResult = null;
  if (size > c3) {
    const intl = util.intl;
    const obj = { size: ConjureAttachmentTypes.formatConjureAttachmentLimit(tmp) };
    formatToPlainStringResult = intl.formatToPlainString(_modDef4499.ThxcOX, obj);
  }
  return formatToPlainStringResult;
}
