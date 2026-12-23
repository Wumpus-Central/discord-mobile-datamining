// _runtime/05851_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05858_get_synchronousScreenUpdatesEnabled.js";
import _mod5867 from "metro/05867__.js";
import Animated from "05868_Animated.js";
import _mod5875 from "metro/05875__.js";
import ScreenStackHeaderSubview from "05877_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05882_SearchBar.js";
import ScreenContainerDefault from "05884_ScreenContainer.js";
import ScreenStackDefault from "05886_ScreenStack.js";
import _modDef5890 from "metro/05890__.js";
import ScreenContentWrapperDefault from "05893_ScreenContentWrapper.js";
import ScreenFooterDefault from "05897_ScreenFooter.js";
import FullWindowOverlayDefault from "05899_FullWindowOverlay.js";
import _modDef5901 from "metro/05901__.js";
import RNSModule from "05852_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5867.enableScreens;
export const enableFreeze = _mod5867.enableFreeze;
export const screensEnabled = _mod5867.screensEnabled;
export const freezeEnabled = _mod5867.freezeEnabled;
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
export const ScreenStackItem = _modDef5890;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5875.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5875.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5901;
