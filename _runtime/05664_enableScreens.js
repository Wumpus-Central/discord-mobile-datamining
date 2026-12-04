// === Module 5664: enableScreens ===

// Module 5664 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5671 */;
import _mod5680 from "module_5680" /* 5680 */;
import Animated from "Animated" /* 5681 */;
import _mod5688 from "module_5688" /* 5688 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5690 */;
import SearchBarDefault from "SearchBar" /* 5695 */;
import ScreenContainerDefault from "ScreenContainer" /* 5697 */;
import ScreenStackDefault from "ScreenStack" /* 5699 */;
import _modDef5703 from "module_5703" /* 5703 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5706 */;
import ScreenFooterDefault from "ScreenFooter" /* 5710 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5712 */;
import _modDef5714 from "module_5714" /* 5714 */;
import RNSModule from "RNSModule" /* 5665 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5680.enableScreens;
export const enableFreeze = _mod5680.enableFreeze;
export const screensEnabled = _mod5680.screensEnabled;
export const freezeEnabled = _mod5680.freezeEnabled;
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
export const ScreenStackItem = _modDef5703;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5688.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5688.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5714;