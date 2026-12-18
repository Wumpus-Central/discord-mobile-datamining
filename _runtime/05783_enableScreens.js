// === Module 5783: enableScreens ===

// Module 5783 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5790 */;
import _mod5799 from "module_5799" /* 5799 */;
import Animated from "Animated" /* 5800 */;
import _mod5807 from "module_5807" /* 5807 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5809 */;
import SearchBarDefault from "SearchBar" /* 5814 */;
import ScreenContainerDefault from "ScreenContainer" /* 5816 */;
import ScreenStackDefault from "ScreenStack" /* 5818 */;
import _modDef5822 from "module_5822" /* 5822 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5825 */;
import ScreenFooterDefault from "ScreenFooter" /* 5829 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5831 */;
import _modDef5833 from "module_5833" /* 5833 */;
import RNSModule from "RNSModule" /* 5784 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5799.enableScreens;
export const enableFreeze = _mod5799.enableFreeze;
export const screensEnabled = _mod5799.screensEnabled;
export const freezeEnabled = _mod5799.freezeEnabled;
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
export const ScreenStackItem = _modDef5822;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5807.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5807.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5833;