// discord_app/modules/embedded_apps/native/components/BaseEmbeddedAppWebView.tsx
import LoggerDefault from "../../../debug/Logger.tsx";
import util from "../../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import URLUtilsDefault from "../../../../utils/URLUtils.tsx";
import AlertActionCreatorsDefault from "../../../../actions/AlertActionCreators.tsx";
import WebView from "../../../../../_runtime/08224_WebView.js";
import getPostMessageJavaScriptDefault from "../webview/getPostMessageJavaScript.tsx";
import useEmbeddedAppCSPDefault from "../../csp/useEmbeddedAppCSP.tsx";
import embeddedWebViewFocus from "../webview/embeddedWebViewFocus.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import DeveloperActivityShelfStore from "../../../activities/DeveloperActivityShelfStore.tsx";
import ThemeStore from "../../../user_settings/ThemeStore.tsx";

require = fn;
function BaseEmbeddedAppWebViewContent(shellBridgeSecret) {
  ({ framePolicy, iframeId } = shellBridgeSecret);
  _require = iframeId;
  let deepLinkQueryParams = shellBridgeSecret.deepLinkQueryParams;
  if (deepLinkQueryParams === undefined) {
    deepLinkQueryParams = {};
  }
  const activityUrl = shellBridgeSecret.activityUrl;
  const applicationId = shellBridgeSecret.applicationId;
  ({ queryParams, onActivityCrash } = shellBridgeSecret);
  const onInvalidUrl = shellBridgeSecret.onInvalidUrl;
  const isPipOrGridMode = shellBridgeSecret.isPipOrGridMode;
  ({ ignoreSilentHardwareSwitch, onLoadEnd, waitForPreviewContent, allowPopups, referrerPolicy } = shellBridgeSecret);
  if (ignoreSilentHardwareSwitch === undefined) {
    ignoreSilentHardwareSwitch = true;
  }
  const safeAreasConfig = shellBridgeSecret.safeAreasConfig;
  const channelId = shellBridgeSecret.channelId;
  const guildId = shellBridgeSecret.guildId;
  const activitySessionId = shellBridgeSecret.activitySessionId;
  c11 = undefined;
  let stateFromStores;
  closure_18 = undefined;
  let ref;
  let callback3;
  let syncIframeColorScheme;
  let origin;
  let callback4;
  const context = safeAreasConfig.useContext(require("WebViewContext").WebViewContext);
  let tmp = c11();
  [tmp6, tmp7] = onInvalidUrl(safeAreasConfig.useState(false), 2);
  const tmp9 = activityUrl(onActivityCrash[29])(tmp6);
  jsx = tmp6;
  c11 = tmp7;
  const logger = tmp9;
  items = [iframeId];
  const memo = safeAreasConfig.useMemo(() => WebView.getWebViewProxy(closure_0), items);
  let rect = activityUrl(onActivityCrash[12])();
  const tmp5 = onInvalidUrl(safeAreasConfig.useState(false), 2);
  const embeddedAppShimVersion =
    require("EmbeddedAppShimExperiment").useEmbeddedAppShimVersion("BaseEmbeddedAppWebView");
  const obj3 = require("EmbeddedAppShimExperiment");
  let obj = {};
  constants = applicationId(onActivityCrash[14]).getConstants();
  const merged = Object.assign(queryParams);
  const merged1 = Object.assign(deepLinkQueryParams);
  obj.frame_id = iframeId;
  obj.platform = require("ActivityPlatform").ActivityPlatform.MOBILE;
  obj.mobile_app_version = constants.Version;
  let max = globalThis;
  obj[require("shimVersion").SHIM_VERSION_PARAM] = "" + embeddedAppShimVersion;
  const obj4 = applicationId(onActivityCrash[14]);
  const tmp15 = activityUrl(onActivityCrash[17])({ allowPopups });
  const str1 = new URLSearchParams(obj).toString();
  const items1 = [activityUrl, str1];
  const memo1 = safeAreasConfig.useMemo(() => URLUtilsDefault.toURLSafe("" + activityUrl + "?" + str1), items1);
  let result;
  if (null != framePolicy) {
    result = tmp2(tmp3[19]).deriveIframeCSPAttributeFromPolicy(framePolicy.policy);
    const tmp2Result = tmp2(tmp3[19]);
  }
  const str = new URLSearchParams(obj);
  const items2 = [guildId];
  let str2 = "light";
  if (tmp2Result4.useStateFromStores(items2, () => closure_0(onActivityCrash[21]).isThemeDark(guildId.theme))) {
    str2 = "dark";
  }
  const tmp19 = activityUrl(onActivityCrash[22])({
    colorScheme: str2,
    embeddedAppUrl: activityUrl,
    iframeUrl: memo1,
    iframeSandboxAttributes: tmp15,
    iframeCsp: result,
    referrerPolicy,
    shimVersion: embeddedAppShimVersion,
    shellBridgeSecret: shellBridgeSecret.shellBridgeSecret,
  });
  const items3 = [applicationId];
  const items4 = [applicationId];
  const callback = obj2.useCallback((nativeEvent) => {
    logger.warn("activity WebView error for appId " + applicationId + ". " + JSON.stringify(nativeEvent.nativeEvent));
  }, items3);
  const items5 = [applicationId, channelId, guildId, activitySessionId, onActivityCrash];
  const callback1 = obj2.useCallback((nativeEvent) => {
    logger.warn(
      "activity WebView render process gone for appId " +
        applicationId +
        ". " +
        JSON.stringify(nativeEvent.nativeEvent),
    );
  }, items4);
  const callback2 = obj2.useCallback(() => {
    logger.warn("activity WebView content process terminated for appId " + applicationId);
    AnalyticsUtilsDefault.track(AnalyticEvents.ACTIVITY_WEB_VIEW_CONTENT_PROCESS_TERMINATED, {
      application_id: applicationId,
      channel_id: channelId,
      guild_id: guildId,
      activity_session_id: activitySessionId,
    });
    onActivityCrash();
  }, items5);
  tmp2Result4 = require("useStateFromStores");
  const items6 = [channelId];
  stateFromStores = require("useStateFromStores").useStateFromStores(items6, () =>
    channelId.getUseActivityUrlOverride(),
  );
  const items7 = [memo1, activityUrl, stateFromStores, tmp7];
  const effect = obj2.useEffect(() => {
    if (null == memo1) {
      if (stateFromStores) {
        _undefined(true);
      } else {
        const _TypeError = TypeError;
        const _HermesInternal = HermesInternal;
        const typeError = new TypeError("Invalid embedded app URL: " + activityUrl);
        throw typeError;
      }
    }
  }, items7);
  const items8 = [tmp9, tmp6];
  const effect1 = obj2.useEffect(() => {
    let tmp = !closure_12;
    if (!closure_12) {
      tmp = c10;
    }
    if (tmp) {
      const obj2 = { title: null, body: null, confirmText: null };
      const intl = util.intl;
      obj2.title = intl.string(util.t.PtobXW);
      const intl2 = util.intl;
      obj2.body = intl2.string(util.t["55iAUT"]);
      const intl3 = util.intl;
      obj2.confirmText = intl3.string(util.t.BddRzS);
      AlertActionCreatorsDefault.show(obj2);
    }
  }, items8);
  const items9 = [tmp6, tmp9, onInvalidUrl];
  const effect2 = obj2.useEffect(() => {
    let tmp2 = null != onInvalidUrl;
    if (tmp2) {
      tmp2 = !closure_12;
    }
    if (tmp2) {
      tmp2 = c10;
    }
    if (tmp2) {
      onInvalidUrl();
    }
  }, items9);
  let left;
  if (safeAreasConfig != null) {
    left = safeAreasConfig.left;
  }
  let num;
  if (rect != null) {
    num = rect.left;
  }
  if (num == null) {
    num = 0;
  }
  let num2 = num;
  if (null != left) {
    if (left.disable) {
      num2 = 0;
    } else if (null != left.override) {
      let _Math2 = Math;
      left = left.override;
      let bound = Math.max(0, left);
    } else {
      bound = num;
      if (null != left.offset) {
        let _Math = Math;
        bound = Math.max(0, num + left.offset);
      }
    }
  }
  let rect1 = { left: num2, right: null, top: null, bottom: null };
  let right;
  if (safeAreasConfig != null) {
    right = safeAreasConfig.right;
  }
  let num5;
  if (rect != null) {
    num5 = rect.right;
  }
  if (num5 == null) {
    num5 = 0;
  }
  let num6 = num5;
  if (null != right) {
    if (right.disable) {
      num6 = 0;
    } else if (null != right.override) {
      let _Math4 = Math;
      right = right.override;
      let bound1 = Math.max(0, right);
    } else {
      bound1 = num5;
      if (null != right.offset) {
        let _Math3 = Math;
        bound1 = Math.max(0, num5 + right.offset);
      }
    }
  }
  rect1.right = num6;
  let top;
  if (safeAreasConfig != null) {
    top = safeAreasConfig.top;
  }
  let num9;
  if (rect != null) {
    num9 = rect.top;
  }
  if (num9 == null) {
    num9 = 0;
  }
  let num10 = num9;
  if (null != top) {
    if (top.disable) {
      num10 = 0;
    } else if (null != top.override) {
      let _Math6 = Math;
      top = top.override;
      let bound2 = Math.max(0, top);
    } else {
      bound2 = num9;
      if (null != top.offset) {
        let _Math5 = Math;
        bound2 = Math.max(0, num9 + top.offset);
      }
    }
  }
  rect1.top = num10;
  let bottom;
  if (safeAreasConfig != null) {
    bottom = safeAreasConfig.bottom;
  }
  let num13;
  if (rect != null) {
    num13 = rect.bottom;
  }
  if (num13 == null) {
    num13 = 0;
  }
  let num14 = num13;
  if (null != bottom) {
    if (bottom.disable) {
      num14 = 0;
    } else if (null != bottom.override) {
      let _Math8 = max.Math;
      max = _Math8.max;
      bottom = bottom.override;
      let maxResult = max(0, bottom);
    } else {
      maxResult = num13;
      if (null != bottom.offset) {
        let _Math7 = Math;
        maxResult = Math.max(0, num13 + bottom.offset);
      }
    }
  }
  rect1.bottom = num14;
  const obj5 = {
    applicationId,
    shellUrl: null,
    iframeUrl: null,
    framePolicy: null,
    frameInsets: null,
    waitForPreviewContent: null,
  };
  let url;
  const tmp2Result5 = require("useStateFromStores");
  if (tmp19 != null) {
    url = tmp19.url;
  }
  if (url == null) {
    url = null;
  }
  obj5.shellUrl = url;
  obj5.iframeUrl = memo1;
  obj5.framePolicy = framePolicy;
  obj5.frameInsets = rect1;
  obj5.waitForPreviewContent = waitForPreviewContent;
  const tmp8ResultResult = activityUrl(onActivityCrash[26])(obj5);
  closure_18 = tmp42;
  ref = obj2.useRef(null);
  const items10 = [iframeId];
  const effect3 = obj2.useEffect(
    () =>
      embeddedWebViewFocus.registerEmbeddedWebViewFocus(closure_0, () => {
        const current = ref.current;
        let focus;
        if (current != null) {
          focus = current.requestFocus();
        }
        return focus;
      }),
    items10,
  );
  _require = isPipOrGridMode(function* (arg0) {
    closure_2 = tmp3;
    closure_129_0 = closure_0;
    yield memo.injectJavaScript(closure_0);
    if (1 === tmp7) {
      c3 = 0;
      const current = ref.current;
      if (current != null) {
        current.injectJavaScript(closure_129_0);
      }
      c5 = 3;
    } else if (arg0 === 1) {
      c5 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c3 = 0;
    }
    return value;
  });
  const items11 = [memo];
  callback3 = obj2.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items11);
  const tmp8Result = activityUrl(onActivityCrash[26]);
  let tmp46 = null;
  if (null != tmp8ResultResult) {
    tmp46 = callback3;
  }
  syncIframeColorScheme = require("useEmbeddedAppShell").useSyncIframeColorScheme(str2, tmp46);
  origin = undefined;
  if (memo1 != null) {
    origin = memo1.origin;
  }
  const items12 = [rect, isPipOrGridMode, null != tmp8ResultResult, memo, origin, safeAreasConfig, callback3];
  callback4 = obj2.useCallback(() => {
    if (closure_18) {
      if (null != memo) {
        if (null != origin) {
          rect = isPipOrGridMode ? { top: 0, bottom: 0, left: 0, right: 0 } : rect;
          const rect2 = safeAreasConfig;
          let left;
          if (safeAreasConfig != null) {
            left = rect2.left;
          }
          let num;
          if (rect != null) {
            num = rect.left;
          }
          if (num == null) {
            num = 0;
          }
          let num2 = num;
          if (null != left) {
            if (left.disable) {
              num2 = 0;
            } else if (null != left.override) {
              const _Math2 = Math;
              left = left.override;
              let bound = Math.max(0, left);
            } else {
              bound = num;
              if (null != left.offset) {
                const _Math = Math;
                bound = Math.max(0, num + left.offset);
              }
            }
          }
          const rect1 = { left: num2, right: null, top: null, bottom: null };
          let right;
          if (rect2 != null) {
            right = rect2.right;
          }
          let num5;
          if (rect != null) {
            num5 = rect.right;
          }
          if (num5 == null) {
            num5 = 0;
          }
          let num6 = num5;
          if (null != right) {
            if (right.disable) {
              num6 = 0;
            } else if (null != right.override) {
              const _Math4 = Math;
              right = right.override;
              let bound1 = Math.max(0, right);
            } else {
              bound1 = num5;
              if (null != right.offset) {
                const _Math3 = Math;
                bound1 = Math.max(0, num5 + right.offset);
              }
            }
          }
          rect1.right = num6;
          let top;
          if (rect2 != null) {
            top = rect2.top;
          }
          let num9;
          if (rect != null) {
            num9 = rect.top;
          }
          if (num9 == null) {
            num9 = 0;
          }
          let num10 = num9;
          if (null != top) {
            if (top.disable) {
              num10 = 0;
            } else if (null != top.override) {
              const _Math6 = Math;
              top = top.override;
              let bound2 = Math.max(0, top);
            } else {
              bound2 = num9;
              if (null != top.offset) {
                const _Math5 = Math;
                bound2 = Math.max(0, num9 + top.offset);
              }
            }
          }
          rect1.top = num10;
          let bottom;
          if (rect2 != null) {
            bottom = rect2.bottom;
          }
          let num13;
          if (rect != null) {
            num13 = rect.bottom;
          }
          if (num13 == null) {
            num13 = 0;
          }
          let num14 = num13;
          if (null != bottom) {
            if (bottom.disable) {
              num14 = 0;
            } else if (null != bottom.override) {
              const _Math8 = Math;
              bottom = bottom.override;
              let bound3 = Math.max(0, bottom);
            } else {
              bound3 = num13;
              if (null != bottom.offset) {
                const _Math7 = Math;
                bound3 = Math.max(0, num13 + bottom.offset);
              }
            }
          }
          const obj = { type: "safeAreaUpdateEvent", data: null };
          const obj2 = { insets: null };
          rect1.bottom = num14;
          obj2.insets = rect1;
          obj.data = obj2;
          callback3(getPostMessageJavaScriptDefault(obj, tmp27));
        }
      }
    }
  }, items12);
  const items13 = [callback4];
  const effect4 = obj2.useEffect(() => {
    callback4();
  }, items13);
  const items14 = [syncIframeColorScheme, callback4];
  let tmp52 = null;
  if (null != tmp8ResultResult) {
    tmp52 = null;
    if (null != tmp19) {
      const obj6 = { style: tmp.webView, ref, source: null };
      ({ html: obj13.html, url: obj13.baseUrl } = tmp19);
      obj6.source = { html: null, baseUrl: null };
      const merged2 = Object.assign(tmp8ResultResult);
      obj6.originWhitelist = ["*"];
      obj6.overScrollMode = "never";
      obj6.scrollEnabled = false;
      obj6.cacheEnabled = true;
      obj6.onError = callback;
      obj6.onLoad = tmp51;
      obj6.onLoadEnd = onLoadEnd;
      obj6.onContentProcessDidTerminate = callback2;
      obj6.onRenderProcessGone = callback1;
      obj6.webViewKey = iframeId;
      obj6.temporaryParentNodeTag = context;
      obj6.messagingWithWebViewKeyEnabled = true;
      obj6.mediaPlaybackRequiresUserAction = false;
      obj6.ignoreSilentHardwareSwitch = ignoreSilentHardwareSwitch;
      obj6.allowsInlineMediaPlayback = true;
      obj6.minimumFontSize = 1;
      obj6.bounces = false;
      obj6.allowsProtectedMedia = true;
      tmp52 = jsx(tmp2(tmp3[11]).WebView, { style: tmp.webView, ref, source: null });
      const obj7 = { html: null, baseUrl: null };
    }
  }
  return tmp52;
}
const AnalyticEvents = fn(1071).AnalyticEvents;
let jsx = fn(21).jsx;
const createStyles = fn(5398);
let closure_11 = createStyles.createStyles({ webView: { backgroundColor: "transparent" } });
let closure_12 = new LoggerDefault("BaseEmbeddedAppWebView");
const size = fn(2);
let result = size.fileFinishedImporting("modules/embedded_apps/native/components/BaseEmbeddedAppWebView.tsx");

export function BaseEmbeddedAppWebView(onLoadError) {
  onLoadError = onLoadError.onLoadError;
  const tmp = useEmbeddedAppCSPDefault(onLoadError.activityUrl);
  items = [tmp.status, onLoadError];
  const effect = noop.useEffect(() => {
    if ("failed" === status.status) {
      onLoadError();
    }
  }, items);
  const status = tmp.status;
  if ("loading" !== status) {
    if ("failed" !== status) {
      if ("not-enforced" !== status) {
        if ("developer-served" !== status) {
          if ("ready" === status) {
            const obj = {};
            ({ policy, routerOrigin } = tmp);
            const merged = Object.assign(onLoadError);
            const obj2 = { policy, routerOrigin };
            obj.framePolicy = obj2;
            return <BaseEmbeddedAppWebViewContent />;
          }
        }
      }
      const obj3 = {};
      const merged1 = Object.assign(onLoadError);
      obj3.framePolicy = null;
      return <BaseEmbeddedAppWebViewContent />;
    }
  }
  return null;
}
