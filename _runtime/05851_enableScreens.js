// === Module 5851: enableScreens ===

// Module 5851 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5858 */;
import _mod5867 from "module_5867" /* 5867 */;
import Animated from "Animated" /* 5868 */;
import _mod5875 from "module_5875" /* 5875 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5877 */;
import SearchBarDefault from "SearchBar" /* 5882 */;
import ScreenContainerDefault from "ScreenContainer" /* 5884 */;
import ScreenStackDefault from "ScreenStack" /* 5886 */;
import _modDef5890 from "module_5890" /* 5890 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5893 */;
import ScreenFooterDefault from "ScreenFooter" /* 5897 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5899 */;
import _modDef5901 from "module_5901" /* 5901 */;
import RNSModule from "RNSModule" /* 5852 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5867.enableScreens;
export const enableFreeze = _mod5867.enableFreeze;
export const screensEnabled = _mod5867.screensEnabled;
export const freezeEnabled = _mod5867.freezeEnabled;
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
export const ScreenStackItem = _modDef5890;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5875.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5875.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5901;