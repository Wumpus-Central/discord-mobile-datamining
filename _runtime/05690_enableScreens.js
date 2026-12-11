// _runtime/05690_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05697_get_synchronousScreenUpdatesEnabled.js";
import _mod5706 from "metro/05706__.js";
import Animated from "05707_Animated.js";
import _mod5714 from "metro/05714__.js";
import ScreenStackHeaderSubview from "05716_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05721_SearchBar.js";
import ScreenContainerDefault from "05723_ScreenContainer.js";
import ScreenStackDefault from "05725_ScreenStack.js";
import _modDef5729 from "metro/05729__.js";
import ScreenContentWrapperDefault from "05732_ScreenContentWrapper.js";
import ScreenFooterDefault from "05736_ScreenFooter.js";
import FullWindowOverlayDefault from "05738_FullWindowOverlay.js";
import _modDef5740 from "metro/05740__.js";
import RNSModule from "05691_RNSModule.js";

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
