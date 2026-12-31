// === Module 14945: embeddedWebViewFocus ===

// Module 14945 (embeddedWebViewFocus)
import size from "module_2" /* 2 */;

const map = new Map();
let result = size.fileFinishedImporting("modules/embedded_apps/native/webview/embeddedWebViewFocus.tsx");

export function registerEmbeddedWebViewFocus(arg0, arg1) {
  closure_1 = arg1;
  const result = arg0.set(arg0, arg1);
  return () => {
    if (map.get(closure_0) === closure_1) {
      map.delete(closure_0);
    }
  };
}
export function requestEmbeddedWebViewFocus(iframeId) {
  value = map.get(iframeId);
  if (value != null) {
    value();
  }
}