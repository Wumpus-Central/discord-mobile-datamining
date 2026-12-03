// === Module 14598: useShouldPinCollectiblesEditPreview ===

// Module 14598 (useShouldPinCollectiblesEditPreview)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1498 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1632 */;
import NavigatorConstants from "NavigatorConstants" /* 6845 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/native/hooks/useShouldPinCollectiblesEditPreview.tsx");

export function useShouldPinCollectiblesEditPreview() {
  ({ top, bottom } = useSafeAreaInsetsDefault());
  return useWindowDimensionsDefault().height - NavigatorConstants.NAV_BAR_HEIGHT_MULTILINE - top - bottom >= 618;
}