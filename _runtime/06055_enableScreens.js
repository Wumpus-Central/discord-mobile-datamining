// _runtime/06055_enableScreens.js
import get_synchronousScreenUpdatesEnabled from "06062_get_synchronousScreenUpdatesEnabled.js";
import _mod6071 from "metro/06071__.js";
import _mod6072 from "metro/06072__.js";
import _mod6079 from "metro/06079__.js";
import ScreenStackHeaderSubview from "06081_ScreenStackHeaderSubview.js";
import SearchBarDefault from "06086_SearchBar.js";
import ScreenContainerDefault from "06088_ScreenContainer.js";
import ScreenStackDefault from "06090_ScreenStack.js";
import _modDef6094 from "metro/06094__.js";
import ScreenContentWrapperDefault from "06097_ScreenContentWrapper.js";
import ScreenFooterDefault from "06101_ScreenFooter.js";
import FullWindowOverlayDefault from "06103_FullWindowOverlay.js";
import _modDef6105 from "metro/06105__.js";
import RNSModule from "06056_RNSModule.js";

const require = globalThis.__r;
const _modDef6072 = _mod6072;

for (const key10015 in require("Tabs")) {
  arg5[key10015] = require("Tabs")[key10015];
  continue;
}

export const enableScreens = _mod6071.enableScreens;
export const enableFreeze = _mod6071.enableFreeze;
export const screensEnabled = _mod6071.screensEnabled;
export const freezeEnabled = _mod6071.freezeEnabled;
export const Screen = _modDef6072;
export const InnerScreen = _mod6072.InnerScreen;
export const ScreenContext = _mod6072.ScreenContext;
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
export const ScreenStackItem = _modDef6094;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = _mod6079.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = _mod6079.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = _modDef6105;
