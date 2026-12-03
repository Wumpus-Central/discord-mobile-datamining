// _runtime/05600_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05607_get_synchronousScreenUpdatesEnabled.js";
import _mod5616 from "metro/05616__.js";
import Animated from "05617_Animated.js";
import _mod5624 from "metro/05624__.js";
import ScreenStackHeaderSubview from "05626_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05631_SearchBar.js";
import ScreenContainerDefault from "05633_ScreenContainer.js";
import ScreenStackDefault from "05635_ScreenStack.js";
import _modDef5639 from "metro/05639__.js";
import ScreenContentWrapperDefault from "05642_ScreenContentWrapper.js";
import ScreenFooterDefault from "05646_ScreenFooter.js";
import FullWindowOverlayDefault from "05648_FullWindowOverlay.js";
import _modDef5650 from "metro/05650__.js";
import RNSModule from "05601_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5616.enableScreens;
export const enableFreeze = _mod5616.enableFreeze;
export const screensEnabled = _mod5616.screensEnabled;
export const freezeEnabled = _mod5616.freezeEnabled;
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
export const ScreenStackItem = _modDef5639;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5624.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5624.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5650;
