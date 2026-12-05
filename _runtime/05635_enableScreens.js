// _runtime/05635_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05642_get_synchronousScreenUpdatesEnabled.js";
import _mod5651 from "metro/05651__.js";
import Animated from "05652_Animated.js";
import _mod5659 from "metro/05659__.js";
import ScreenStackHeaderSubview from "05661_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05666_SearchBar.js";
import ScreenContainerDefault from "05668_ScreenContainer.js";
import ScreenStackDefault from "05670_ScreenStack.js";
import _modDef5674 from "metro/05674__.js";
import ScreenContentWrapperDefault from "05677_ScreenContentWrapper.js";
import ScreenFooterDefault from "05681_ScreenFooter.js";
import FullWindowOverlayDefault from "05683_FullWindowOverlay.js";
import _modDef5685 from "metro/05685__.js";
import RNSModule from "05636_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5651.enableScreens;
export const enableFreeze = _mod5651.enableFreeze;
export const screensEnabled = _mod5651.screensEnabled;
export const freezeEnabled = _mod5651.freezeEnabled;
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
export const ScreenStackItem = _modDef5674;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5659.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5659.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5685;
