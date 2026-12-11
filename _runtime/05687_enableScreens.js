// _runtime/05687_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05694_get_synchronousScreenUpdatesEnabled.js";
import _mod5703 from "metro/05703__.js";
import Animated from "05704_Animated.js";
import _mod5711 from "metro/05711__.js";
import ScreenStackHeaderSubview from "05713_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05718_SearchBar.js";
import ScreenContainerDefault from "05720_ScreenContainer.js";
import ScreenStackDefault from "05722_ScreenStack.js";
import _modDef5726 from "metro/05726__.js";
import ScreenContentWrapperDefault from "05729_ScreenContentWrapper.js";
import ScreenFooterDefault from "05733_ScreenFooter.js";
import FullWindowOverlayDefault from "05735_FullWindowOverlay.js";
import _modDef5737 from "metro/05737__.js";
import RNSModule from "05688_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5703.enableScreens;
export const enableFreeze = _mod5703.enableFreeze;
export const screensEnabled = _mod5703.screensEnabled;
export const freezeEnabled = _mod5703.freezeEnabled;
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
export const ScreenStackItem = _modDef5726;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5711.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5711.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5737;
