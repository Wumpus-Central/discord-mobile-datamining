// === Module 11415: conjureArchiveLimits ===

// Module 11415 (conjureArchiveLimits)
import util from "util" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureAttachmentTypes from "ConjureAttachmentTypes" /* 11171 */;
import size from "module_2" /* 2 */;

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