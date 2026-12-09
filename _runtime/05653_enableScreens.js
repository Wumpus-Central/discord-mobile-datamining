// === Module 5653: enableScreens ===

// Module 5653 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5660 */;
import _mod5669 from "module_5669" /* 5669 */;
import Animated from "Animated" /* 5670 */;
import _mod5677 from "module_5677" /* 5677 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5679 */;
import SearchBarDefault from "SearchBar" /* 5684 */;
import ScreenContainerDefault from "ScreenContainer" /* 5686 */;
import ScreenStackDefault from "ScreenStack" /* 5688 */;
import _modDef5692 from "module_5692" /* 5692 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5695 */;
import ScreenFooterDefault from "ScreenFooter" /* 5699 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5701 */;
import _modDef5703 from "module_5703" /* 5703 */;
import RNSModule from "RNSModule" /* 5654 */;

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5669.enableScreens;
export const enableFreeze = _mod5669.enableFreeze;
export const screensEnabled = _mod5669.screensEnabled;
export const freezeEnabled = _mod5669.freezeEnabled;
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
export const ScreenStackItem = _modDef5692;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5677.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5677.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5703;