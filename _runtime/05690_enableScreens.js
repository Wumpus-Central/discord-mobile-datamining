// === Module 5690: enableScreens ===

// Module 5690 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5697 */;
import _mod5706 from "module_5706" /* 5706 */;
import Animated from "Animated" /* 5707 */;
import _mod5714 from "module_5714" /* 5714 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5716 */;
import SearchBarDefault from "SearchBar" /* 5721 */;
import ScreenContainerDefault from "ScreenContainer" /* 5723 */;
import ScreenStackDefault from "ScreenStack" /* 5725 */;
import _modDef5729 from "module_5729" /* 5729 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5732 */;
import ScreenFooterDefault from "ScreenFooter" /* 5736 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5738 */;
import _modDef5740 from "module_5740" /* 5740 */;
import RNSModule from "RNSModule" /* 5691 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5706.enableScreens;
export const enableFreeze = _mod5706.enableFreeze;
export const screensEnabled = _mod5706.screensEnabled;
export const freezeEnabled = _mod5706.freezeEnabled;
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
export const ScreenStackItem = _modDef5729;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5714.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5714.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5740;