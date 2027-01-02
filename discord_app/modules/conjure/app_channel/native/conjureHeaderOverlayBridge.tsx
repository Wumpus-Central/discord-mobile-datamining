// discord_app/modules/conjure/app_channel/native/conjureHeaderOverlayBridge.tsx
import URLUtilsDefault from "../../../../utils/URLUtils.tsx";
import EmbeddedAppTypes from "../../../embedded_apps/EmbeddedAppTypes.tsx";
import WebView from "../../../../../_runtime/08224_WebView.js";
import getPostMessageJavaScriptDefault from "../../../embedded_apps/native/webview/getPostMessageJavaScript.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import FramesStore from "../../../frames/FramesStore.tsx";

require = fn;
function injectToFrame() {
  const self = this;
  const apply = closure_16.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_16 = async function _injectToFrame(arg0) {
  if (c2 === 2) {
    c2 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj4 = { value, done: true };
      return obj4;
    } else {
      return { value: "Icon", done: null };
    }
  } else {
    try {
      c2 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          frame = frame.getFrame(closure_0);
          if (null != frame) {
            if (isLaunched(frame)) {
              if (null != frame.data.iframeId) {
                const toURLSafeResult = URLUtilsDefault.toURLSafe(frame.data.url);
                let origin;
                if (toURLSafeResult != null) {
                  origin = toURLSafeResult.origin;
                }
                if (null != origin) {
                  const webViewProxy = WebView.getWebViewProxy(frame.data.iframeId);
                  c4 = 1;
                  c3 = 2;
                  c2 = 1;
                  const obj6 = {
                    value: webViewProxy.injectJavaScript(getPostMessageJavaScriptDefault(closure_1, origin)),
                    done: false,
                  };
                  return obj6;
                }
              }
            }
          }
        }
      } else {
        if (1 === tmp6) {
          c4 = 0;
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c4 = 0;
        }
        c4 = 0;
        c2 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c2 = 3;
    } catch (tmp13) {
      if (tmp3 === c4) {
        c2 = tmp2;
        throw tmp13;
      } else {
        c3 = tmp;
      }
    }
  }
};
const ConjureAppChannelHeaderOverlayStore = fn(14945);
({
  getConjureHeaderInsets: hasOwnProperty,
  parseHeaderOverlayMode: closure_6,
  parseHeaderOverlayTone: metroImportDefault,
  sanitizeHeaderBackgroundColor: closure_8,
  setConjureHeaderInsets: closure_9,
  setConjureHeaderOverlay: closure_10,
} = ConjureAppChannelHeaderOverlayStore);
const isLaunched = fn(5580).isLaunched;
let c12 = "conjure-header-overlay";
let c13 = "conjure-header-insets";
let c14 = "conjure-header-query";
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_channel/native/conjureHeaderOverlayBridge.tsx");

export const HEADER_OVERLAY_CONFIG_TYPE = "conjure-header-overlay";
export const HEADER_OVERLAY_INSETS_TYPE = "conjure-header-insets";
export const HEADER_OVERLAY_QUERY_TYPE = "conjure-header-query";
export function handleConjureHeaderOverlayMessage(contextSource, type2) {
  if (null != type2) {
    if (typeof type2 === "object") {
      if (type2.type !== c12) {
        return false;
      } else if (contextSource.type !== EmbeddedAppTypes.EmbeddedContextSourceType.FRAME) {
        return true;
      } else {
        const tmp6 = timestampProducer(type2.mode);
        const obj = {
          mode: tmp6,
          backgroundColor: React5(type2.backgroundColor),
          tone: metroImportDefault(type2.tone),
        };
        refs(contextSource.frameId, obj);
        const rect = hasOwnProperty(contextSource.frameId);
        if (null != rect) {
          const frameId = contextSource.frameId;
          const rect1 = { height: null, top: null, right: null, left: null };
          const _Math = Math;
          const _Math2 = Math;
          rect1.height = Math.max(0, Math.round(rect.height));
          const _Math3 = Math;
          const _Math4 = Math;
          rect1.top = Math.max(0, Math.round(rect.top));
          const _Math5 = Math;
          const _Math6 = Math;
          rect1.right = Math.max(0, Math.round(rect.right));
          const _Math7 = Math;
          const _Math8 = Math;
          rect1.left = Math.max(0, Math.round(rect.left));
          React6(frameId, rect1);
          const obj2 = { type };
          const merged = Object.assign(rect1);
          injectToFrame(frameId, obj2);
        }
        return true;
      }
    }
  }
  return false;
}
export function postConjureHeaderInsets(frameId, rect) {
  rect = {
    height: Math.max(0, Math.round(rect.height)),
    top: Math.max(0, Math.round(rect.top)),
    right: Math.max(0, Math.round(rect.right)),
    left: Math.max(0, Math.round(rect.left)),
  };
  React6(frameId, rect);
  const merged = Object.assign(rect);
  injectToFrame(frameId, { type });
}
export function queryConjureHeaderOverlay(id2) {
  injectToFrame(id2, { type: type2 });
}
