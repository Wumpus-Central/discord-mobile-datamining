// === Module 5687: enableScreens ===

// Module 5687 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5694 */;
import _mod5703 from "module_5703" /* 5703 */;
import Animated from "Animated" /* 5704 */;
import _mod5711 from "module_5711" /* 5711 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5713 */;
import SearchBarDefault from "SearchBar" /* 5718 */;
import ScreenContainerDefault from "ScreenContainer" /* 5720 */;
import ScreenStackDefault from "ScreenStack" /* 5722 */;
import _modDef5726 from "module_5726" /* 5726 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5729 */;
import ScreenFooterDefault from "ScreenFooter" /* 5733 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5735 */;
import _modDef5737 from "module_5737" /* 5737 */;
import RNSModule from "RNSModule" /* 5688 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5703.enableScreens;
export const enableFreeze = _mod5703.enableFreeze;
export const screensEnabled = _mod5703.screensEnabled;
export const freezeEnabled = _mod5703.freezeEnabled;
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
export const ScreenStackItem = _modDef5726;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5711.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5711.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5737;