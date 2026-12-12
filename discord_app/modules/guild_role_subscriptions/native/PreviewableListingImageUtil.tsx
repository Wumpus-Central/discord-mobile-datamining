// === Module 20922: PreviewableListingImageUtil ===

// Module 20922 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20923 */;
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