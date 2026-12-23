// === Module 5853: enableScreens ===

// Module 5853 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5860 */;
import _mod5869 from "module_5869" /* 5869 */;
import Animated from "Animated" /* 5870 */;
import _mod5877 from "module_5877" /* 5877 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5879 */;
import SearchBarDefault from "SearchBar" /* 5884 */;
import ScreenContainerDefault from "ScreenContainer" /* 5886 */;
import ScreenStackDefault from "ScreenStack" /* 5888 */;
import _modDef5892 from "module_5892" /* 5892 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5895 */;
import ScreenFooterDefault from "ScreenFooter" /* 5899 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5901 */;
import _modDef5903 from "module_5903" /* 5903 */;
import RNSModule from "RNSModule" /* 5854 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5869.enableScreens;
export const enableFreeze = _mod5869.enableFreeze;
export const screensEnabled = _mod5869.screensEnabled;
export const freezeEnabled = _mod5869.freezeEnabled;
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
export const ScreenStackItem = _modDef5892;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5877.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5877.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5903;