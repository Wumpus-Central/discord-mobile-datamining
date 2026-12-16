// _runtime/05759_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05766_get_synchronousScreenUpdatesEnabled.js";
import _mod5775 from "metro/05775__.js";
import Animated from "05776_Animated.js";
import _mod5783 from "metro/05783__.js";
import ScreenStackHeaderSubview from "05785_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05790_SearchBar.js";
import ScreenContainerDefault from "05792_ScreenContainer.js";
import ScreenStackDefault from "05794_ScreenStack.js";
import _modDef5798 from "metro/05798__.js";
import ScreenContentWrapperDefault from "05801_ScreenContentWrapper.js";
import ScreenFooterDefault from "05805_ScreenFooter.js";
import FullWindowOverlayDefault from "05807_FullWindowOverlay.js";
import _modDef5809 from "metro/05809__.js";
import RNSModule from "05760_RNSModule.js";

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
