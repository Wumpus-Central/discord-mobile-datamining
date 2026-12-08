// _runtime/05639_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05646_get_synchronousScreenUpdatesEnabled.js";
import _mod5655 from "metro/05655__.js";
import Animated from "05656_Animated.js";
import _mod5663 from "metro/05663__.js";
import ScreenStackHeaderSubview from "05665_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05670_SearchBar.js";
import ScreenContainerDefault from "05672_ScreenContainer.js";
import ScreenStackDefault from "05674_ScreenStack.js";
import _modDef5678 from "metro/05678__.js";
import ScreenContentWrapperDefault from "05681_ScreenContentWrapper.js";
import ScreenFooterDefault from "05685_ScreenFooter.js";
import FullWindowOverlayDefault from "05687_FullWindowOverlay.js";
import _modDef5689 from "metro/05689__.js";
import RNSModule from "05640_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5655.enableScreens;
export const enableFreeze = _mod5655.enableFreeze;
export const screensEnabled = _mod5655.screensEnabled;
export const freezeEnabled = _mod5655.freezeEnabled;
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
export const ScreenStackItem = _modDef5678;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5663.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5663.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5689;
