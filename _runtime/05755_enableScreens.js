// === Module 5755: enableScreens ===

// Module 5755 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5762 */;
import _mod5771 from "module_5771" /* 5771 */;
import Animated from "Animated" /* 5772 */;
import _mod5779 from "module_5779" /* 5779 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5781 */;
import SearchBarDefault from "SearchBar" /* 5786 */;
import ScreenContainerDefault from "ScreenContainer" /* 5788 */;
import ScreenStackDefault from "ScreenStack" /* 5790 */;
import _modDef5794 from "module_5794" /* 5794 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5797 */;
import ScreenFooterDefault from "ScreenFooter" /* 5801 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5803 */;
import _modDef5805 from "module_5805" /* 5805 */;
import RNSModule from "RNSModule" /* 5756 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5771.enableScreens;
export const enableFreeze = _mod5771.enableFreeze;
export const screensEnabled = _mod5771.screensEnabled;
export const freezeEnabled = _mod5771.freezeEnabled;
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
export const ScreenStackItem = _modDef5794;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5779.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5779.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5805;