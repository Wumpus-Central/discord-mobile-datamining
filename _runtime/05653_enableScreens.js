// _runtime/05653_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05660_get_synchronousScreenUpdatesEnabled.js";
import _mod5669 from "metro/05669__.js";
import Animated from "05670_Animated.js";
import _mod5677 from "metro/05677__.js";
import ScreenStackHeaderSubview from "05679_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05684_SearchBar.js";
import ScreenContainerDefault from "05686_ScreenContainer.js";
import ScreenStackDefault from "05688_ScreenStack.js";
import _modDef5692 from "metro/05692__.js";
import ScreenContentWrapperDefault from "05695_ScreenContentWrapper.js";
import ScreenFooterDefault from "05699_ScreenFooter.js";
import FullWindowOverlayDefault from "05701_FullWindowOverlay.js";
import _modDef5703 from "metro/05703__.js";
import RNSModule from "05654_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5669.enableScreens;
export const enableFreeze = _mod5669.enableFreeze;
export const screensEnabled = _mod5669.screensEnabled;
export const freezeEnabled = _mod5669.freezeEnabled;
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
export const ScreenStackItem = _modDef5692;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5677.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5677.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5703;
