// discord_app/modules/links/native/BrowserManager.tsx
import ConstantsIOS from "../../../ConstantsIOS.tsx";
import GlobalUtils from "../../../utils/GlobalUtils.tsx";
import PlatformUtils2 from "../../../utils/PlatformUtils.tsx";
import LinkingDefault from "../../../lib/native/Linking.tsx";
import NativeBrowserManagerModule from "../../../../discord_common/js/packages/rtn-codegen/js/NativeBrowserManagerModule.tsx";
import NativeBrowserManagerModuleIOSDefault from "../../../../discord_common/js/packages/rtn-codegen/js/NativeBrowserManagerModuleIOS.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

const NativeBrowserManagerModuleDefault = NativeBrowserManagerModule;

require = fn;
let closure_8 = async function _browserManagerClearWebsiteData() {
  if (c0 === 2) {
    c0 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj4 = { value, done: true };
      return obj4;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c0 = 2;
      if (0 === c1) {
        if (arg0 === 1) {
          c0 = 3;
          throw value;
        } else if (arg0 === 2) {
          c0 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          if (obj2.isIOS()) {
            c1 = 1;
            c0 = 1;
            const obj6 = { value: NativeBrowserManagerModuleIOSDefault.clearWebsiteData(), done: false };
            return obj6;
          }
          obj2 = PlatformUtils2;
        }
      } else if (arg0 === 1) {
        c0 = 3;
        throw value;
      } else if (arg0 === 2) {
        c0 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c0 = 3;
      return { value: "IconComponent", done: "IconComponent" };
    } catch (tmp8) {
      c0 = tmp;
      throw tmp8;
    }
  }
};
const AppState = fn(17).AppState;
const PlatformUtils = fn(1381);
if (PlatformUtils.isAndroid()) {
  let importDefaultResult = NativeBrowserManagerModuleDefault;
} else {
  importDefaultResult = NativeBrowserManagerModuleIOSDefault;
}
const hasOwnProperty = importDefaultResult;
function getBrowserManagerSelectedBrowser() {
  return closure_6.getState().selectedBrowser;
}
const module_560 = fn(560);
let closure_6 = module_560.create(() => {
  const obj = {};
  const merged = Object.assign(importDefaultResult.getConstants());
  obj.isInAppBrowserOpen = false;
  return obj;
});
let c7 = null;
const size = fn(2);
let result = size.fileFinishedImporting("modules/links/native/BrowserManager.tsx");

export function useBrowserManagerSupportsInAppBrowser() {
  return closure_6((supportsInAppBrowser) => supportsInAppBrowser.supportsInAppBrowser);
}
export function useBrowserManagerSelectedBrowser() {
  return closure_6((selectedBrowser) => selectedBrowser.selectedBrowser);
}
export { getBrowserManagerSelectedBrowser };
export function useIsInAppBrowserOpen() {
  return closure_6((isInAppBrowserOpen) => isInAppBrowserOpen.isInAppBrowserOpen);
}
export function getIsInAppBrowserOpen() {
  return closure_6.getState().isInAppBrowserOpen;
}
export function subscribeToIsInAppBrowserOpen(arg0) {
  closure_0 = arg0;
  return closure_6.subscribe((isInAppBrowserOpen, isInAppBrowserOpen2) => {
    if (isInAppBrowserOpen.isInAppBrowserOpen !== isInAppBrowserOpen2.isInAppBrowserOpen) {
      closure_0(isInAppBrowserOpen.isInAppBrowserOpen, isInAppBrowserOpen2.isInAppBrowserOpen);
    }
  });
}
export function browserManagerOpenUrl(href) {
  let selectedBrowser = EXTERNAL;
  if (EXTERNAL === undefined) {
    selectedBrowser = state.getState().selectedBrowser;
  }
  let openExternalURL = dependencyMap;
  if (selectedBrowser !== ConstantsIOS.WebBrowserType.EXTERNAL) {
    PlatformUtils2;
    if (selectedBrowser === ConstantsIOS.WebBrowserType.IN_APP) {
      let nextPromise = importDefaultResult.openInAppURL(href).then((result) => {
        if (false !== result) {
          state.setState({ isInAppBrowserOpen: true });
          if (_null != null) {
            obj4.remove();
          }
          _null = null;
          if (obj.isIOS()) {
            _null = NativeBrowserManagerModuleIOSDefault.onSafariViewControllerDidFinish(() => {
              state.setState({ isInAppBrowserOpen: false });
              if (_null != null) {
                _null.remove();
              }
              _null = null;
            });
          } else {
            if (tmp2Result.isAndroid()) {
              _null = AppState.addEventListener("change", (event) => {
                let isInAppBrowserOpen = "active" === event;
                if (isInAppBrowserOpen) {
                  isInAppBrowserOpen = state.getState().isInAppBrowserOpen;
                }
                if (isInAppBrowserOpen) {
                  state.setState({ isInAppBrowserOpen: false });
                  if (c7 != null) {
                    obj.remove();
                  }
                  c7 = null;
                  obj = c7;
                }
              });
            }
            tmp2Result = PlatformUtils2;
          }
          obj = PlatformUtils2;
          obj4 = _null;
        }
      });
      const openInAppURLResult = importDefaultResult.openInAppURL(href);
    } else {
      nextPromise = GlobalUtils.assertNever(selectedBrowser);
      const tmp2Result3 = GlobalUtils;
    }
    return nextPromise;
  }
  if (!tmp2Result4.isAndroid()) {
    LinkingDefault.performURLNavigation(href);
    let resolved = Promise.resolve();
  }
  tmp2Result4 = PlatformUtils2;
  openExternalURL = NativeBrowserManagerModuleDefault.openExternalURL;
  resolved = openExternalURL(href);
}
export function browserManagerSelectBrowser(selectedBrowser) {
  if (obj.isAndroid()) {
    const obj3 = {};
    obj3[ConstantsIOS.WebBrowserType.EXTERNAL] = NativeBrowserManagerModule.BrowserType.EXTERNAL;
    obj3[ConstantsIOS.WebBrowserType.IN_APP] = NativeBrowserManagerModule.BrowserType.IN_APP;
    if (null != obj3[selectedBrowser]) {
      const browser = NativeBrowserManagerModuleDefault.selectBrowser(tmp5);
    }
  } else {
    const browser1 = NativeBrowserManagerModuleIOSDefault.selectBrowser(selectedBrowser);
  }
  closure_6.setState({ selectedBrowser });
  obj = PlatformUtils2;
  const obj5 = { selectedBrowser };
}
export function browserManagerCloseBrowser() {
  closure_6.setState({ isInAppBrowserOpen: false });
  if (obj.isIOS()) {
    NativeBrowserManagerModuleIOSDefault.closeBrowser();
  }
  obj = PlatformUtils2;
}
export function browserManagerClearWebsiteData() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function openPlayStoreInlineInstall(url, appId, arg2, impressionToken) {
  closure_0 = arg2;
  closure_1 = Date.now();
  if (obj.isAndroid()) {
    let openPlayStoreInlineResult = NativeBrowserManagerModuleDefault.openPlayStoreInline(
      url,
      appId,
      function callback() {
        if (closure_0 != null) {
          tmp2(tmp);
        }
      },
    );
  } else if (null == appId) {
    openPlayStoreInlineResult = Promise.resolve(false);
  } else {
    if (null != arg2) {
      const result = NativeBrowserManagerModuleIOSDefault.setOpenAppStoreDismissCallback(() => {
        closure_0(Date.now() - closure_1);
      });
    }
    impressionToken = undefined;
    if (impressionToken != null) {
      impressionToken = impressionToken.impressionToken;
    }
    if (impressionToken == null) {
      impressionToken = null;
    }
    openPlayStoreInlineResult = NativeBrowserManagerModuleIOSDefault.openAppStoreInline(url, appId, impressionToken);
  }
  return openPlayStoreInlineResult;
}
