// === Module 10908: openEmojiActionSheet ===

// Module 10908 (openEmojiActionSheet)
import EmojiConstants from "EmojiConstants" /* 1391 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1415 */;
import showEmojiActionSheetDefault from "showEmojiActionSheet" /* 10909 */;
import size from "module_2" /* 2 */;

const EMOJI_URL_BASE_SIZE = EmojiConstants.EMOJI_URL_BASE_SIZE;
const result = size.fileFinishedImporting("modules/emoji_picker/native/components/openEmojiActionSheet.tsx");

export function openEmojiActionSheet(uniqueName) {
  if (null != uniqueName.uniqueName) {
    if ("" !== uniqueName.uniqueName) {
      let name = uniqueName.uniqueName;
    }
    if (null == uniqueName.id) {
      if (null != uniqueName.surrogates) {
        const obj4 = { surrogate: uniqueName.surrogates, content: null };
        const _HermesInternal = HermesInternal;
        obj4.content = ":" + name + ":";
        let obj = obj4;
      }
      showEmojiActionSheetDefault(obj);
    }
    obj = { id: uniqueName.id, alt: name, src: null };
    if (null != uniqueName.id) {
      const obj6 = { id: null, animated: null, size: null };
      ({ id: obj3.id, animated: obj3.animated } = uniqueName);
      obj6.size = EMOJI_URL_BASE_SIZE;
      let url = AvatarUtilsDefault.getEmojiURL(obj6);
    } else {
      url = uniqueName.url;
    }
    obj.src = url;
  }
  name = uniqueName.name;
}