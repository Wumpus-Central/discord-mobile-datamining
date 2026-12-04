// discord_app/modules/explicit_media_redaction/findComponentMedia.tsx
import Server from "../../flow/Server.tsx";
import getComponentChildren from "../interaction_components/getComponentChildren.tsx";
import MediaTypes from "../media/MediaTypes.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/explicit_media_redaction/findComponentMedia.tsx");
function findComponentMedia(arg0) {
  let obj = arg0;
  if (!Array.isArray(arg0)) {
    items = [arg0];
    obj = items;
  }
  return obj
    .flatMap((type) => {
      type = type.type;
      if (Server.ComponentType.THUMBNAIL === type) {
        items = [type.media];
        let mapped = items;
      } else if (Server.ComponentType.MEDIA_GALLERY === type) {
        const items1 = type.items;
        mapped = items1.map((media) => media.media);
      } else if (Server.ComponentType.FILE === type) {
        const items2 = [type.file];
        mapped = items2;
      } else {
        mapped = [];
        const type2 = type.type;
      }
      const items3 = [...mapped];
      const componentChildren = getComponentChildren.getComponentChildren(type);
      HermesBuiltin.arraySpread(componentChildren.flatMap(findComponentMedia), tmp3);
      return items3;
    })
    .map((item) => {
      let toUnfurledMediaItemResult = item;
      if ("proxy_url" in item) {
        toUnfurledMediaItemResult = MediaTypes.toUnfurledMediaItem(item);
      }
      return toUnfurledMediaItemResult;
    });
}

export default findComponentMedia;
