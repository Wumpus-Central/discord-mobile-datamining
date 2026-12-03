// === Module 5600: enableScreens ===

// Module 5600 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5607 */;
import _mod5616 from "module_5616" /* 5616 */;
import Animated from "Animated" /* 5617 */;
import _mod5624 from "module_5624" /* 5624 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5626 */;
import SearchBarDefault from "SearchBar" /* 5631 */;
import ScreenContainerDefault from "ScreenContainer" /* 5633 */;
import ScreenStackDefault from "ScreenStack" /* 5635 */;
import _modDef5639 from "module_5639" /* 5639 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5642 */;
import ScreenFooterDefault from "ScreenFooter" /* 5646 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5648 */;
import _modDef5650 from "module_5650" /* 5650 */;
import RNSModule from "RNSModule" /* 5601 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5616.enableScreens;
export const enableFreeze = _mod5616.enableFreeze;
export const screensEnabled = _mod5616.screensEnabled;
export const freezeEnabled = _mod5616.freezeEnabled;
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
export const ScreenStackItem = _modDef5639;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5624.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5624.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5650;