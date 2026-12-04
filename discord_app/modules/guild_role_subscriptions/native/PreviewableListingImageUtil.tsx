// === Module 20902: PreviewableListingImageUtil ===

// Module 20902 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/PreviewableListingImageUtil.tsx");

export function getSource(imageLocal) {
  if (null != imageLocal.imageLocal) {
    imageLocal = imageLocal.imageLocal;
  } else {
    imageLocal = ListingImageUtilAll.getSource(imageLocal);
  }
  return imageLocal;
}