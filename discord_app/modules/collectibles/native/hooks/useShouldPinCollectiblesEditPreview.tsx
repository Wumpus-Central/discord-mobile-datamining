// === Module 15437: useShouldPinCollectiblesEditPreview ===

// Module 15437 (useShouldPinCollectiblesEditPreview)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import NavigatorConstants from "NavigatorConstants" /* 7109 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/native/hooks/useShouldPinCollectiblesEditPreview.tsx");

export function useShouldPinCollectiblesEditPreview() {
  ({ top, bottom } = useSafeAreaInsetsDefault());
  return useWindowDimensionsDefault().height - NavigatorConstants.NAV_BAR_HEIGHT_MULTILINE - top - bottom >= 618;
}