// _runtime/05754_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05761_get_synchronousScreenUpdatesEnabled.js";
import _mod5770 from "metro/05770__.js";
import Animated from "05771_Animated.js";
import _mod5778 from "metro/05778__.js";
import ScreenStackHeaderSubview from "05780_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05785_SearchBar.js";
import ScreenContainerDefault from "05787_ScreenContainer.js";
import ScreenStackDefault from "05789_ScreenStack.js";
import _modDef5793 from "metro/05793__.js";
import ScreenContentWrapperDefault from "05796_ScreenContentWrapper.js";
import ScreenFooterDefault from "05800_ScreenFooter.js";
import FullWindowOverlayDefault from "05802_FullWindowOverlay.js";
import _modDef5804 from "metro/05804__.js";
import RNSModule from "05755_RNSModule.js";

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
