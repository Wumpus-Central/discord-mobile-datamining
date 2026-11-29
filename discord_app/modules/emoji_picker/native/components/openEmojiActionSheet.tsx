// discord_app/modules/emoji_picker/native/components/openEmojiActionSheet.tsx
import EmojiConstants from "../../../emojis/EmojiConstants.tsx";
import AvatarUtilsDefault from "../../../../utils/AvatarUtils.tsx";
import showEmojiActionSheetDefault from "../../../messages/native/emoji/showEmojiActionSheet.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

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
