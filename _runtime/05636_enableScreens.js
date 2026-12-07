// _runtime/05636_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "05643_get_synchronousScreenUpdatesEnabled.js";
import _mod5652 from "metro/05652__.js";
import Animated from "05653_Animated.js";
import _mod5660 from "metro/05660__.js";
import ScreenStackHeaderSubview from "05662_ScreenStackHeaderSubview.js";
import SearchBarDefault from "05667_SearchBar.js";
import ScreenContainerDefault from "05669_ScreenContainer.js";
import ScreenStackDefault from "05671_ScreenStack.js";
import _modDef5675 from "metro/05675__.js";
import ScreenContentWrapperDefault from "05678_ScreenContentWrapper.js";
import ScreenFooterDefault from "05682_ScreenFooter.js";
import FullWindowOverlayDefault from "05684_FullWindowOverlay.js";
import _modDef5686 from "metro/05686__.js";
import RNSModule from "05637_RNSModule.js";

const require = globalThis.__r;
const AnimatedDefault = Animated;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod5652.enableScreens;
export const enableFreeze = _mod5652.enableFreeze;
export const screensEnabled = _mod5652.screensEnabled;
export const freezeEnabled = _mod5652.freezeEnabled;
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
export const ScreenStackItem = _modDef5675;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod5660.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod5660.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef5686;
