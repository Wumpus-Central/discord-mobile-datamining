// discord_app/modules/embedded_apps/native/webview/createEmbeddedAppFrameScript.tsx
import EmbeddedAppConstants from "../../EmbeddedAppConstants.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

let closure_0 = EmbeddedAppConstants.EMBEDDED_APP_PAGE_LOADED_MESSAGE;
const result = size.fileFinishedImporting("modules/embedded_apps/native/webview/createEmbeddedAppFrameScript.tsx");

export function createEmbeddedAppFrameScript(insets) {
  let rect = insets.insets;
  const json = JSON.stringify(insets.embeddedAppOrigin);
  if (rect == null) {
    rect = { top: 0, bottom: 0, left: 0, right: 0 };
  }
  const rect1 = { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right };
  const json1 = JSON.stringify(rect1);
  return (
    "\n(function () {\n  if (window.origin !== " +
    json +
    ") return;\n" +
    "\n  var insets = " +
    json1 +
    ";\n  function writeSafeAreaVars() {\n    var root = document.documentElement;\n    if (root == null) return false;\n    root.style.setProperty('--discord-safe-area-inset-left', insets.left + 'px');\n    root.style.setProperty('--discord-safe-area-inset-right', insets.right + 'px');\n    root.style.setProperty('--discord-safe-area-inset-top', insets.top + 'px');\n    root.style.setProperty('--discord-safe-area-inset-bottom', insets.bottom + 'px');\n    return true;\n  }\n\n  if (!writeSafeAreaVars()) {\n    var observer = new MutationObserver(function () {\n      if (writeSafeAreaVars()) observer.disconnect();\n    });\n    observer.observe(document, {childList: true});\n  }\n  window.addEventListener('load', function () {\n    writeSafeAreaVars();\n    if (window.parent === window.top) {\n      window.parent.postMessage({type: " +
    JSON.stringify(closure_0) +
    "}, '*');\n    }\n  });\n\n  window.addEventListener('message', function (e) {\n    var message = e.data;\n    if (e.source !== window.parent || message == null || message.type !== 'safeAreaUpdateEvent') return;\n    insets = message.data.insets;\n    if (writeSafeAreaVars()) {\n      window.dispatchEvent(new Event('resize'));\n      document.documentElement.offsetHeight;\n    }\n  });\n" +
    "\n})();\n"
  );
}
