// _runtime/05755_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05762_get_synchronousScreenUpdatesEnabled.js";
import _mod5771 from "metro/05771__.js";
import Animated from "05772_Animated.js";
import _mod5779 from "metro/05779__.js";
import ScreenStackHeaderSubview from "05781_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05786_SearchBar.js";
import ScreenContainerDefault from "05788_ScreenContainer.js";
import ScreenStackDefault from "05790_ScreenStack.js";
import _modDef5794 from "metro/05794__.js";
import ScreenContentWrapperDefault from "05797_ScreenContentWrapper.js";
import ScreenFooterDefault from "05801_ScreenFooter.js";
import FullWindowOverlayDefault from "05803_FullWindowOverlay.js";
import _modDef5805 from "metro/05805__.js";
import RNSModule from "05756_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5771.enableScreens;
export const enableFreeze = _mod5771.enableFreeze;
export const screensEnabled = _mod5771.screensEnabled;
export const freezeEnabled = _mod5771.freezeEnabled;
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
export const ScreenStackItem = _modDef5794;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5779.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5779.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5805;
