// discord_app/modules/embedded_apps/native/webview/createEmbeddedAppFrameScript.tsx
import EmbeddedAppConstants from "../../EmbeddedAppConstants.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

let closure_0 = EmbeddedAppConstants.EMBEDDED_APP_PAGE_LOADED_MESSAGE;
let c1 =
  "\n  function waitForContent() {\n    if (document.querySelector('script[data-conjure-unavailable], script[data-conjure-status]')) return;\n    const changes = new MutationObserver(schedule);\n    const events = ['loadeddata', 'animationend', 'transitionend', 'resize'];\n    const paints = window.PerformanceObserver?.supportedEntryTypes?.includes('paint')\n      ? new window.PerformanceObserver(schedule) : null;\n    let pending = false;\n    let canvasTimer;\n    let canvasTimedOut = false;\n    function hasPainted() {\n      return paints == null || window.performance.getEntriesByName('first-contentful-paint').length > 0;\n    }\n    function hasContent(element) {\n      const rect = element.getBoundingClientRect();\n      if (!rect.width || !rect.height || rect.right <= 0 || rect.bottom <= 0 || rect.left >= innerWidth || rect.top >= innerHeight) return false;\n      if (element.checkVisibility?.({checkOpacity: true, checkVisibilityCSS: true}) === false) return false;\n      const style = getComputedStyle(element);\n      if (style.visibility !== 'visible' || style.opacity === '0') return false;\n      if (element.matches('canvas, img, svg, video')) {\n        if (element.matches('img') && (!element.complete || !element.naturalWidth)) return false;\n        if (element.matches('video') && element.readyState < element.HAVE_CURRENT_DATA) return false;\n        if (hasPainted()) return true;\n        if (!element.matches('canvas')) return false;\n        canvasTimer ??= setTimeout(() => { canvasTimedOut = true; schedule(); }, 5000);\n        return canvasTimedOut;\n      }\n      if (style.backgroundImage !== 'none' && (!style.backgroundImage.includes('url(') || hasPainted())) return true;\n      for (const node of element.childNodes) {\n        if (node.nodeType === 3 && node.textContent.trim()) return true;\n      }\n      return element !== document.body && (rect.width < innerWidth || rect.height < innerHeight)\n        && style.backgroundColor !== 'rgba(0, 0, 0, 0)';\n    }\n    function check() {\n      pending = false;\n      if (document.querySelector('#conjure-preview-recovering')) return;\n      if (!hasContent(document.body) && !Array.from(document.body.querySelectorAll('*')).some(hasContent)) return;\n      clearTimeout(canvasTimer);\n      changes.disconnect();\n      paints?.disconnect();\n      document.removeEventListener('load', schedule, true);\n      for (const event of events) window.removeEventListener(event, schedule, true);\n      reportLoaded();\n    }\n    function schedule() {\n      if (pending) return;\n      pending = true;\n      requestAnimationFrame(() => requestAnimationFrame(check));\n    }\n    changes.observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true});\n    paints?.observe({type: 'paint', buffered: true});\n    document.addEventListener('load', schedule, true);\n    for (const event of events) window.addEventListener(event, schedule, true);\n    schedule();\n  }\n";
const result = size.fileFinishedImporting("modules/embedded_apps/native/webview/createEmbeddedAppFrameScript.tsx");

export function createEmbeddedAppFrameScript(embeddedAppOrigin) {
  ({ insets, waitForPreviewContent } = embeddedAppOrigin);
  if (waitForPreviewContent === undefined) {
    waitForPreviewContent = false;
  }
  const json = JSON.stringify(embeddedAppOrigin.embeddedAppOrigin);
  if (insets == null) {
    insets = { top: 0, bottom: 0, left: 0, right: 0 };
  }
  const rect = { top: insets.top, bottom: insets.bottom, left: insets.left, right: insets.right };
  const combined =
    "\n  var insets = " +
    JSON.stringify(rect) +
    ";\n  function writeSafeAreaVars() {\n    var root = document.documentElement;\n    if (root == null) return false;\n    root.style.setProperty('--discord-safe-area-inset-left', insets.left + 'px');\n    root.style.setProperty('--discord-safe-area-inset-right', insets.right + 'px');\n    root.style.setProperty('--discord-safe-area-inset-top', insets.top + 'px');\n    root.style.setProperty('--discord-safe-area-inset-bottom', insets.bottom + 'px');\n    return true;\n  }\n\n  if (!writeSafeAreaVars()) {\n    var observer = new MutationObserver(function () {\n      if (writeSafeAreaVars()) observer.disconnect();\n    });\n    observer.observe(document, {childList: true});\n  }\n  window.addEventListener('load', writeSafeAreaVars);\n\n  window.addEventListener('message', function (e) {\n    var message = e.data;\n    if (e.source !== window.parent || message == null || message.type !== 'safeAreaUpdateEvent') return;\n    insets = message.data.insets;\n    if (writeSafeAreaVars()) {\n      window.dispatchEvent(new Event('resize'));\n      document.documentElement.offsetHeight;\n    }\n  });\n";
  const json1 = JSON.stringify(closure_0);
  let str = "reportLoaded";
  if (waitForPreviewContent) {
    str = "waitForContent";
  }
  let str2 = "";
  if (waitForPreviewContent) {
    str2 = c1;
  }
  return (
    "\n(function () {\n  if (window.origin !== " +
    json +
    ") return;\n" +
    combined +
    "\n  if (window.parent !== window.top) return;\n  function reportLoaded() {\n    window.parent.postMessage({type: " +
    json1 +
    "}, '*');\n  }\n  window.addEventListener('load', " +
    str +
    ", {once: true});\n" +
    str2 +
    "\n})();\n"
  );
}
