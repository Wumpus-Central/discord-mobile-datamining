// === Module 5636: enableScreens ===

// Module 5636 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5643 */;
import _mod5652 from "module_5652" /* 5652 */;
import Animated from "Animated" /* 5653 */;
import _mod5660 from "module_5660" /* 5660 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5662 */;
import SearchBarDefault from "SearchBar" /* 5667 */;
import ScreenContainerDefault from "ScreenContainer" /* 5669 */;
import ScreenStackDefault from "ScreenStack" /* 5671 */;
import _modDef5675 from "module_5675" /* 5675 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5678 */;
import ScreenFooterDefault from "ScreenFooter" /* 5682 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5684 */;
import _modDef5686 from "module_5686" /* 5686 */;
import RNSModule from "RNSModule" /* 5637 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5652.enableScreens;
export const enableFreeze = _mod5652.enableFreeze;
export const screensEnabled = _mod5652.screensEnabled;
export const freezeEnabled = _mod5652.freezeEnabled;
export const Screen = AnimatedDefault;
export const InnerScreen = Animated.InnerScreen;
export const ScreenContext = Animated.ScreenContext;
export const ScreenStackHeaderConfig = ScreenStackHeaderSubview.ScreenStackHeaderConfig;
export const ScreenStackHeaderSubview = ScreenStackHeaderSubview.ScreenStackHeaderSubview;
export const ScreenStackHeaderLeftView = ScreenStackHeaderSubview.ScreenStackHeaderLeftView;
export const ScreenStackHeaderCenterView = ScreenStackHeaderSubview.ScreenStackHeaderCenterView;
export const ScreenStackHeaderRightView = ScreenStackHeaderSubview.ScreenStackHeaderRightView;
export const ScreenStackHeaderBackButtonImage = ScreenStackHeaderSubview.ScreenStackHeaderBackButtonImage;
export const ScreenStackHeaderSearchBarView = ScreenStackHeaderSubview.ScreenStackHeaderSearchBarView;
export const SearchBar = SearchBarDefault;
export const ScreenContainer = ScreenContainerDefault;
export const ScreenStack = ScreenStackDefault;
export const ScreenStackItem = _modDef5675;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5660.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5660.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5686;