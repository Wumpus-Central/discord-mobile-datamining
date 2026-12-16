// === Module 14980: useShouldPinCollectiblesEditPreview ===

// Module 14980 (useShouldPinCollectiblesEditPreview)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1501 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1635 */;
import NavigatorConstants from "NavigatorConstants" /* 7013 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/native/hooks/useShouldPinCollectiblesEditPreview.tsx");

export function useShouldPinCollectiblesEditPreview() {
  ({ top, bottom } = useSafeAreaInsetsDefault());
  return useWindowDimensionsDefault().height - NavigatorConstants.NAV_BAR_HEIGHT_MULTILINE - top - bottom >= 618;
}