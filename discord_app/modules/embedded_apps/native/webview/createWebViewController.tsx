// discord_app/modules/embedded_apps/native/webview/createWebViewController.tsx
import ComponentDispatchUtils from "../../../../utils/ComponentDispatchUtils.tsx";
import bridgeProtocol from "../../../../../discord_common/js/packages/embedded-app-shims/src/native-shell/bridgeProtocol.tsx";
import WebViewPostMessageTransportDefault from "../../../rpc/native/server/transports/WebViewPostMessageTransport.tsx";
import conjureHeaderOverlayBridge from "../../../conjure/app_channel/native/conjureHeaderOverlayBridge.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";

const require = globalThis.__r;

require = fn;
const EmbeddedAppConstants = fn(8071);
({ EMBEDDED_APP_DISALLOWED_NAVIGATION_MESSAGE: closure_4, EMBEDDED_APP_PAGE_LOADED_MESSAGE: hasOwnProperty } =
  EmbeddedAppConstants);
const ComponentActions = fn(1071).ComponentActions;
const Constants = fn(6084);
({ MAX_POST_MESSAGE_STRING_LENGTH: metroImportDefault, TransportTypes: closure_8 } = Constants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/embedded_apps/native/webview/createWebViewController.tsx");

export default function createWebViewController(id, contextSource) {
  _require = id;
  contextSource = contextSource.contextSource;
  ({
    getOrigin: dependencyMap,
    onDisallowedNavigation: asyncGeneratorStep,
    onPageLoaded: closure_4,
    shellBridgeSecret,
  } = contextSource);
  function postMessageToWebView() {
    const self = this;
    const apply = closure_8.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }
  closure_8 = async function _postMessageToWebView(arg0) {
    closure_3 = tmp3;
    await webViewProxy.injectJavaScript(closure_1(14928)(closure_0, closure_1));
    if (1 === tmp7) {
      c5 = 0;
      closure_130_0 = closure_4;
      contextSource(1245).captureException(closure_130_0);
      c7 = 3;
      contextSource(1245);
    } else if (arg0 === 1) {
      c7 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c5 = 0;
    }
    return value;
  };
  let webViewProxy = require("WebView").getWebViewProxy(id);
  let obj = require("WebView");
  _require = asyncGeneratorStep(async (arg0) => {
    closure_2 = tmp3;
    await c6.injectJavaScript(closure_0);
    if (1 === tmp7) {
      c4 = 0;
      closure_129_0 = closure_3;
      contextSource(1245).captureException(closure_129_0);
      webViewProxy = 3;
      contextSource(1245);
    } else if (arg0 === 1) {
      webViewProxy = 3;
      throw value;
    } else if (arg0 !== 2) {
      c4 = 0;
    }
    return value;
  });
  closure_9 = require("createEmbeddedAppShimMessageHandler").createEmbeddedAppShimMessageHandler(
    id,
    shellBridgeSecret,
    function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    },
  );
  closure_10 = webViewProxy.addOnMessageListener((data) => {
    const tmp3 = dependencyMap();
    if (null != tmp3) {
      const obj3 = { type: constants.POST_MESSAGE, origin: tmp3, iframeId };
      if (typeof data.data === "string") {
        if (data.data.length > metroImportDefault) {
          const result = WebViewPostMessageTransportDefault.rejectOversizedMessage(obj3, postMessageToWebView);
        }
      }
      try {
        const _JSON = JSON;
        const parsed = JSON.parse(data.data);
        let type;
        if (parsed != null) {
          type = parsed.type;
        }
        if (type === hasOwnProperty) {
          if (tmp6[bridgeProtocol.SHELL_BRIDGE_KEY] === shellBridgeSecret) {
            if (closure_1_4 != null) {
              const tmp20 = closure_1_4();
            }
          }
        } else if (!closure_9.handleMessage(tmp6)) {
          if (!obj.handleConjureHeaderOverlayMessage(contextSource, tmp6)) {
            if (typeof tmp6 === "object") {
              WebViewPostMessageTransportDefault.handleMessage(tmp6, obj3, postMessageToWebView);
            }
          }
          obj = conjureHeaderOverlayBridge;
        }
      } catch (tmp22) {
        const _SyntaxError = SyntaxError;
        if (tmp22 instanceof SyntaxError) {
          if (tmp2.data === React4) {
            asyncGeneratorStep();
          }
        } else {
          throw tmp22;
        }
      }
    }
  });
  let ComponentDispatch = require("ComponentDispatchUtils").ComponentDispatch;
  ComponentDispatch.dispatch(webViewProxy.IFRAME_MOUNT, { id, data: { contextSource } });
  return {
    iframeId: id,
    shellBridgeSecret,
    release() {
      closure_10.remove();
      const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
      ComponentDispatch.dispatch(ComponentActions.IFRAME_UNMOUNT, { id });
      closure_9.close();
      webViewProxy.releaseWebView();
    },
  };
}
