// === Module 6055: enableScreens ===

// Module 6055 (enableScreens)
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 6062 */;
import _mod6071 from "module_6071" /* 6071 */;
import _mod6072 from "module_6072" /* 6072 */;
import _mod6079 from "module_6079" /* 6079 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 6081 */;
import SearchBarDefault from "SearchBar" /* 6086 */;
import ScreenContainerDefault from "ScreenContainer" /* 6088 */;
import ScreenStackDefault from "ScreenStack" /* 6090 */;
import _modDef6094 from "module_6094" /* 6094 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 6097 */;
import ScreenFooterDefault from "ScreenFooter" /* 6101 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 6103 */;
import _modDef6105 from "module_6105" /* 6105 */;
import RNSModule from "RNSModule" /* 6056 */;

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