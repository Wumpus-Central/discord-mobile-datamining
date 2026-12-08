// === Module 5639: enableScreens ===

// Module 5639 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5646 */;
import _mod5655 from "module_5655" /* 5655 */;
import Animated from "Animated" /* 5656 */;
import _mod5663 from "module_5663" /* 5663 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5665 */;
import SearchBarDefault from "SearchBar" /* 5670 */;
import ScreenContainerDefault from "ScreenContainer" /* 5672 */;
import ScreenStackDefault from "ScreenStack" /* 5674 */;
import _modDef5678 from "module_5678" /* 5678 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5681 */;
import ScreenFooterDefault from "ScreenFooter" /* 5685 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5687 */;
import _modDef5689 from "module_5689" /* 5689 */;
import RNSModule from "RNSModule" /* 5640 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5655.enableScreens;
export const enableFreeze = _mod5655.enableFreeze;
export const screensEnabled = _mod5655.screensEnabled;
export const freezeEnabled = _mod5655.freezeEnabled;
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
export const ScreenStackItem = _modDef5678;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5663.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5663.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5689;