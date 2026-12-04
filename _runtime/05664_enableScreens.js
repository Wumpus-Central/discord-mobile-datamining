// _runtime/05664_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05671_get_synchronousScreenUpdatesEnabled.js";
import _mod5680 from "metro/05680__.js";
import Animated from "05681_Animated.js";
import _mod5688 from "metro/05688__.js";
import ScreenStackHeaderSubview from "05690_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05695_SearchBar.js";
import ScreenContainerDefault from "05697_ScreenContainer.js";
import ScreenStackDefault from "05699_ScreenStack.js";
import _modDef5703 from "metro/05703__.js";
import ScreenContentWrapperDefault from "05706_ScreenContentWrapper.js";
import ScreenFooterDefault from "05710_ScreenFooter.js";
import FullWindowOverlayDefault from "05712_FullWindowOverlay.js";
import _modDef5714 from "metro/05714__.js";
import RNSModule from "05665_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5680.enableScreens;
export const enableFreeze = _mod5680.enableFreeze;
export const screensEnabled = _mod5680.screensEnabled;
export const freezeEnabled = _mod5680.freezeEnabled;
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
export const ScreenStackItem = _modDef5703;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5688.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5688.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5714;
