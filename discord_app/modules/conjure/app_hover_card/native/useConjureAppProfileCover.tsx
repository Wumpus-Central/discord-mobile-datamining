// === Module 13872: useConjureAppProfileCover ===

// Module 13872 (useConjureAppProfileCover)
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/useConjureAppProfileCover.tsx");

export default function useConjureAppProfileCover(getCoverImageURL) {
  const tmp = _slicedToArray(noop.useState(null), 2);
  closure_0 = tmp[1];
  let coverImageURL;
  if (getCoverImageURL != null) {
    coverImageURL = getCoverImageURL.getCoverImageURL(1024);
  }
  if (coverImageURL == null) {
    coverImageURL = null;
  }
  let tmp3 = null;
  if (coverImageURL !== tmp[0]) {
    tmp3 = coverImageURL;
  }
  coverImageURL = tmp3;
  items = [coverImageURL];
  const onCoverError = noop.useCallback(() => closure_0(coverImageURL), items);
  const items1 = [tmp3, onCoverError];
  return noop.useMemo(() => ({ coverURL: coverImageURL, onCoverError }), items1);
};