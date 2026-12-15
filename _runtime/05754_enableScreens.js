// === Module 5754: enableScreens ===

// Module 5754 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5761 */;
import _mod5770 from "module_5770" /* 5770 */;
import Animated from "Animated" /* 5771 */;
import _mod5778 from "module_5778" /* 5778 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5780 */;
import SearchBarDefault from "SearchBar" /* 5785 */;
import ScreenContainerDefault from "ScreenContainer" /* 5787 */;
import ScreenStackDefault from "ScreenStack" /* 5789 */;
import _modDef5793 from "module_5793" /* 5793 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5796 */;
import ScreenFooterDefault from "ScreenFooter" /* 5800 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5802 */;
import _modDef5804 from "module_5804" /* 5804 */;
import RNSModule from "RNSModule" /* 5755 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5770.enableScreens;
export const enableFreeze = _mod5770.enableFreeze;
export const screensEnabled = _mod5770.screensEnabled;
export const freezeEnabled = _mod5770.freezeEnabled;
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
export const ScreenStackItem = _modDef5793;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5778.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5778.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5804;