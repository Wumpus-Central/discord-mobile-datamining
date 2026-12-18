// _runtime/05783_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05790_get_synchronousScreenUpdatesEnabled.js";
import _mod5799 from "metro/05799__.js";
import Animated from "05800_Animated.js";
import _mod5807 from "metro/05807__.js";
import ScreenStackHeaderSubview from "05809_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05814_SearchBar.js";
import ScreenContainerDefault from "05816_ScreenContainer.js";
import ScreenStackDefault from "05818_ScreenStack.js";
import _modDef5822 from "metro/05822__.js";
import ScreenContentWrapperDefault from "05825_ScreenContentWrapper.js";
import ScreenFooterDefault from "05829_ScreenFooter.js";
import FullWindowOverlayDefault from "05831_FullWindowOverlay.js";
import _modDef5833 from "metro/05833__.js";
import RNSModule from "05784_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5799.enableScreens;
export const enableFreeze = _mod5799.enableFreeze;
export const screensEnabled = _mod5799.screensEnabled;
export const freezeEnabled = _mod5799.freezeEnabled;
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
export const ScreenStackItem = _modDef5822;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5807.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5807.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5833;
