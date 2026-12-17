// === Module 14505: useWebViewPlatformProps ===

// Module 14505 (useWebViewPlatformProps)
import createEmbeddedAppFrameScript from "createEmbeddedAppFrameScript" /* 14506 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/embedded_apps/native/webview/useWebViewPlatformProps.android.tsx");

export default function useWebViewPlatformProps(iframeUrl) {
  iframeUrl = iframeUrl.iframeUrl;
  let tmp3 = null;
  if (null != iframeUrl) {
    const obj = { androidInjectedJavaScriptForOrigins: null };
    const obj2 = { script: null, allowedOriginRules: null };
    const obj4 = { embeddedAppOrigin: iframeUrl.origin, insets: tmp, waitForPreviewContent: tmp2 };
    obj2.script = createEmbeddedAppFrameScript.createEmbeddedAppFrameScript(obj4);
    items = [iframeUrl.origin];
    obj2.allowedOriginRules = items;
    obj.androidInjectedJavaScriptForOrigins = obj2;
    tmp3 = obj;
  }
  return tmp3;
};