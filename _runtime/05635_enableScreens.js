// === Module 5635: enableScreens ===

// Module 5635 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5642 */;
import _mod5651 from "module_5651" /* 5651 */;
import Animated from "Animated" /* 5652 */;
import _mod5659 from "module_5659" /* 5659 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5661 */;
import SearchBarDefault from "SearchBar" /* 5666 */;
import ScreenContainerDefault from "ScreenContainer" /* 5668 */;
import ScreenStackDefault from "ScreenStack" /* 5670 */;
import _modDef5674 from "module_5674" /* 5674 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5677 */;
import ScreenFooterDefault from "ScreenFooter" /* 5681 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5683 */;
import _modDef5685 from "module_5685" /* 5685 */;
import RNSModule from "RNSModule" /* 5636 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5651.enableScreens;
export const enableFreeze = _mod5651.enableFreeze;
export const screensEnabled = _mod5651.screensEnabled;
export const freezeEnabled = _mod5651.freezeEnabled;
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
export const ScreenStackItem = _modDef5674;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5659.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5659.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5685;