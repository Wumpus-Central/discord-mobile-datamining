// === Module 5598: enableScreens ===

// Module 5598 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5605 */;
import _mod5614 from "module_5614" /* 5614 */;
import Animated from "Animated" /* 5615 */;
import _mod5622 from "module_5622" /* 5622 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5624 */;
import SearchBarDefault from "SearchBar" /* 5629 */;
import ScreenContainerDefault from "ScreenContainer" /* 5631 */;
import ScreenStackDefault from "ScreenStack" /* 5633 */;
import _modDef5637 from "module_5637" /* 5637 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5640 */;
import ScreenFooterDefault from "ScreenFooter" /* 5644 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5646 */;
import _modDef5648 from "module_5648" /* 5648 */;
import RNSModule from "RNSModule" /* 5599 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5614.enableScreens;
export const enableFreeze = _mod5614.enableFreeze;
export const screensEnabled = _mod5614.screensEnabled;
export const freezeEnabled = _mod5614.freezeEnabled;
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
export const ScreenStackItem = _modDef5637;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5622.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5622.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5648;