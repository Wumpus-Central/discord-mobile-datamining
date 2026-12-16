// === Module 5759: enableScreens ===

// Module 5759 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5766 */;
import _mod5775 from "module_5775" /* 5775 */;
import Animated from "Animated" /* 5776 */;
import _mod5783 from "module_5783" /* 5783 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5785 */;
import SearchBarDefault from "SearchBar" /* 5790 */;
import ScreenContainerDefault from "ScreenContainer" /* 5792 */;
import ScreenStackDefault from "ScreenStack" /* 5794 */;
import _modDef5798 from "module_5798" /* 5798 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5801 */;
import ScreenFooterDefault from "ScreenFooter" /* 5805 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5807 */;
import _modDef5809 from "module_5809" /* 5809 */;
import RNSModule from "RNSModule" /* 5760 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5775.enableScreens;
export const enableFreeze = _mod5775.enableFreeze;
export const screensEnabled = _mod5775.screensEnabled;
export const freezeEnabled = _mod5775.freezeEnabled;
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
export const ScreenStackItem = _modDef5798;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5783.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5783.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5809;