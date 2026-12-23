// _runtime/05853_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05860_get_synchronousScreenUpdatesEnabled.js";
import _mod5869 from "metro/05869__.js";
import Animated from "05870_Animated.js";
import _mod5877 from "metro/05877__.js";
import ScreenStackHeaderSubview from "05879_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05884_SearchBar.js";
import ScreenContainerDefault from "05886_ScreenContainer.js";
import ScreenStackDefault from "05888_ScreenStack.js";
import _modDef5892 from "metro/05892__.js";
import ScreenContentWrapperDefault from "05895_ScreenContentWrapper.js";
import ScreenFooterDefault from "05899_ScreenFooter.js";
import FullWindowOverlayDefault from "05901_FullWindowOverlay.js";
import _modDef5903 from "metro/05903__.js";
import RNSModule from "05854_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5869.enableScreens;
export const enableFreeze = _mod5869.enableFreeze;
export const screensEnabled = _mod5869.screensEnabled;
export const freezeEnabled = _mod5869.freezeEnabled;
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
export const ScreenStackItem = _modDef5892;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5877.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5877.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5903;
