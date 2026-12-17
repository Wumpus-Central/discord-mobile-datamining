// === Module 5774: enableScreens ===

// Module 5774 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5781 */;
import _mod5790 from "module_5790" /* 5790 */;
import Animated from "Animated" /* 5791 */;
import _mod5798 from "module_5798" /* 5798 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5800 */;
import SearchBarDefault from "SearchBar" /* 5805 */;
import ScreenContainerDefault from "ScreenContainer" /* 5807 */;
import ScreenStackDefault from "ScreenStack" /* 5809 */;
import _modDef5813 from "module_5813" /* 5813 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5816 */;
import ScreenFooterDefault from "ScreenFooter" /* 5820 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5822 */;
import _modDef5824 from "module_5824" /* 5824 */;
import RNSModule from "RNSModule" /* 5775 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5790.enableScreens;
export const enableFreeze = _mod5790.enableFreeze;
export const screensEnabled = _mod5790.screensEnabled;
export const freezeEnabled = _mod5790.freezeEnabled;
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
export const ScreenStackItem = _modDef5813;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5798.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5798.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5824;