// _runtime/05854_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05861_get_synchronousScreenUpdatesEnabled.js";
import _mod5870 from "metro/05870__.js";
import Animated from "05871_Animated.js";
import _mod5878 from "metro/05878__.js";
import ScreenStackHeaderSubview from "05880_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05885_SearchBar.js";
import ScreenContainerDefault from "05887_ScreenContainer.js";
import ScreenStackDefault from "05889_ScreenStack.js";
import _modDef5893 from "metro/05893__.js";
import ScreenContentWrapperDefault from "05896_ScreenContentWrapper.js";
import ScreenFooterDefault from "05900_ScreenFooter.js";
import FullWindowOverlayDefault from "05902_FullWindowOverlay.js";
import _modDef5904 from "metro/05904__.js";
import RNSModule from "05855_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5870.enableScreens;
export const enableFreeze = _mod5870.enableFreeze;
export const screensEnabled = _mod5870.screensEnabled;
export const freezeEnabled = _mod5870.freezeEnabled;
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
export const ScreenStackItem = _modDef5893;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5878.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5878.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5904;
