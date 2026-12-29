// discord_app/modules/conjure/chat/ConjureAttachmentTypes.tsx
import FileSizeUtils from "../../../utils/FileSizeUtils.tsx";
import size from "../../../../_runtime/metro/00002__.js";

function isViewableConjureImage(id) {
  let hasItem = null != id.id;
  if (hasItem) {
    hasItem = set.has(id.content_type);
  }
  return hasItem;
}
function isPlayableConjureAudio(id) {
  let hasItem = null != id.id;
  if (hasItem) {
    hasItem = set1.has(id.content_type);
  }
  return hasItem;
}
function isPlayableConjureVideo(id) {
  let hasItem = null != id.id;
  if (hasItem) {
    hasItem = set2.has(id.content_type);
  }
  return hasItem;
}
function formatConjureAttachmentSize(size) {
  return FileSizeUtils.formatKbSize(size, { useKibibytes: true, useSpace: true });
}
const set = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
const set1 = new Set([
  "audio/mpeg",
  "audio/mp4",
  "audio/wav",
  "audio/x-wav",
  "audio/ogg",
  "audio/webm",
  "audio/aac",
  "audio/flac",
]);
const set2 = new Set(["video/mp4", "video/webm", "video/quicktime"]);
let c8 = 5242880;
let c9 = 52428800;
const result = size.fileFinishedImporting("modules/conjure/chat/ConjureAttachmentTypes.tsx");

export const CONJURE_VIEWABLE_IMAGE_TYPES = set;
export { isViewableConjureImage };
export { isPlayableConjureAudio };
export { isPlayableConjureVideo };
export function partitionConjureAttachments(attachments, fn) {
  const inlineImages = [];
  const inlineVideos = [];
  const inlineAudios = [];
  const otherAttachments = [];
  const iter = attachments[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (null != nextResult.id) {
      if (fn(tmp2.id)) {
        if (isViewableConjureImage(tmp2)) {
          let arr = inlineImages.push(tmp2);
          continue;
        } else if (isPlayableConjureVideo(tmp2)) {
          let arr2 = inlineVideos.push(tmp2);
          continue;
        } else if (isPlayableConjureAudio(tmp2)) {
          let arr3 = inlineAudios.push(tmp2);
          continue;
        }
        continue;
      }
      continue;
    }
    let arr4 = otherAttachments.push(tmp2);
    continue;
  }
  return { inlineImages, inlineVideos, inlineAudios, otherAttachments };
}
export const CONJURE_EAGER_AUDIO_LOAD_BYTES = 2097152;
export const CONJURE_EAGER_VIDEO_LOAD_BYTES = 4194304;
export const CONJURE_MAX_IMAGE_ATTACHMENT_BYTES = 5242880;
export const CONJURE_MAX_ATTACHMENT_BYTES = 52428800;
export const CONJURE_MAX_ATTACHMENTS_PER_MESSAGE = 10;
export const CONJURE_STAGED_ATTACHMENT_TTL_MS = 3600000;
export function conjureAttachmentLimit(contentType) {
  return set.has(contentType) ? c8 : c9;
}
export function isConjureAttachmentWithinLimit(size, contentType) {
  return size <= (set.has(contentType) ? c8 : c9);
}
export { formatConjureAttachmentSize };
export const formatConjureAttachmentLimit = formatConjureAttachmentSize;
