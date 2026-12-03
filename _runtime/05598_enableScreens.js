// _runtime/05598_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05605_get_synchronousScreenUpdatesEnabled.js";
import _mod5614 from "metro/05614__.js";
import Animated from "05615_Animated.js";
import _mod5622 from "metro/05622__.js";
import ScreenStackHeaderSubview from "05624_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05629_SearchBar.js";
import ScreenContainerDefault from "05631_ScreenContainer.js";
import ScreenStackDefault from "05633_ScreenStack.js";
import _modDef5637 from "metro/05637__.js";
import ScreenContentWrapperDefault from "05640_ScreenContentWrapper.js";
import ScreenFooterDefault from "05644_ScreenFooter.js";
import FullWindowOverlayDefault from "05646_FullWindowOverlay.js";
import _modDef5648 from "metro/05648__.js";
import RNSModule from "05599_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5614.enableScreens;
export const enableFreeze = _mod5614.enableFreeze;
export const screensEnabled = _mod5614.screensEnabled;
export const freezeEnabled = _mod5614.freezeEnabled;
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
export const ScreenStackItem = _modDef5637;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5622.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5622.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5648;
