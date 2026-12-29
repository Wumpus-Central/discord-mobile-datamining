// === Module 5854: enableScreens ===

// Module 5854 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5861 */;
import _mod5870 from "module_5870" /* 5870 */;
import Animated from "Animated" /* 5871 */;
import _mod5878 from "module_5878" /* 5878 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5880 */;
import SearchBarDefault from "SearchBar" /* 5885 */;
import ScreenContainerDefault from "ScreenContainer" /* 5887 */;
import ScreenStackDefault from "ScreenStack" /* 5889 */;
import _modDef5893 from "module_5893" /* 5893 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5896 */;
import ScreenFooterDefault from "ScreenFooter" /* 5900 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5902 */;
import _modDef5904 from "module_5904" /* 5904 */;
import RNSModule from "RNSModule" /* 5855 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5870.enableScreens;
export const enableFreeze = _mod5870.enableFreeze;
export const screensEnabled = _mod5870.screensEnabled;
export const freezeEnabled = _mod5870.freezeEnabled;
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
export const ScreenStackItem = _modDef5893;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5878.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5878.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5904;