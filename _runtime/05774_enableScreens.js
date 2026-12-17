// _runtime/05774_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05781_get_synchronousScreenUpdatesEnabled.js";
import _mod5790 from "metro/05790__.js";
import Animated from "05791_Animated.js";
import _mod5798 from "metro/05798__.js";
import ScreenStackHeaderSubview from "05800_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05805_SearchBar.js";
import ScreenContainerDefault from "05807_ScreenContainer.js";
import ScreenStackDefault from "05809_ScreenStack.js";
import _modDef5813 from "metro/05813__.js";
import ScreenContentWrapperDefault from "05816_ScreenContentWrapper.js";
import ScreenFooterDefault from "05820_ScreenFooter.js";
import FullWindowOverlayDefault from "05822_FullWindowOverlay.js";
import _modDef5824 from "metro/05824__.js";
import RNSModule from "05775_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5790.enableScreens;
export const enableFreeze = _mod5790.enableFreeze;
export const screensEnabled = _mod5790.screensEnabled;
export const freezeEnabled = _mod5790.freezeEnabled;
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
export const ScreenStackItem = _modDef5813;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5798.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5798.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5824;
