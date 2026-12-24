// discord_app/modules/embedded_apps/native/shell/createShellHtml.tsx
import bridgeProtocol from "../../../../../discord_common/js/packages/embedded-app-shims/src/native-shell/bridgeProtocol.tsx";
import _modDef14779 from "../../../../../_runtime/metro/14779__.js";
import EmbeddedAppConstants from "../../EmbeddedAppConstants.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

({
  EMBEDDED_APP_DISALLOWED_NAVIGATION_MESSAGE: c3,
  EMBEDDED_APP_FRAME_ELEMENT_ID: closure_4,
  EMBEDDED_APP_PAGE_LOADED_MESSAGE: hasOwnProperty,
} = EmbeddedAppConstants);
const result = size.fileFinishedImporting("modules/embedded_apps/native/shell/createShellHtml.tsx");

export function createShellHtml(shimVersion) {
  ({ iframeUrl, colorScheme, iframeSandboxAttributes, iframeCsp, referrerPolicy, shellBridgeSecret } = shimVersion);
  let str = "";
  let str2 = "";
  if (null != iframeCsp) {
    const _HermesInternal = HermesInternal;
    str2 = ' csp="' + iframeCsp + '"';
  }
  const combined = '<meta http-equiv="Content-Security-Policy" content="frame-src ' + iframeUrl.origin + '" />';
  let combined1 = str;
  if (obj.isAndroid()) {
    const _JSON = JSON;
    const _HermesInternal2 = HermesInternal;
    combined1 =
      "<script type=\"text/javascript\">\n          document.addEventListener('securitypolicyviolation', e => {\n            if (e.effectiveDirective === 'frame-src') {\n              window.ReactNativeWebView.postMessage(" +
      JSON.stringify(React3) +
      ");\n            }\n          });\n      </script>";
  }
  if (2 === shimVersion.shimVersion) {
    const tmp8 = _modDef14779;
    const _JSON2 = JSON;
    const _JSON3 = JSON;
    const json = JSON.stringify(shellBridgeSecret);
    const _HermesInternal3 = HermesInternal;
    str =
      '<script type="text/javascript">' +
      tmp8 +
      '</script>\n      <script type="text/javascript">' +
      bridgeProtocol.SHELL_BRIDGE_GLOBAL +
      ".start(" +
      json +
      ", " +
      JSON.stringify(React4) +
      ");</script>";
  }
  const json1 = JSON.stringify(hasOwnProperty);
  const json2 = JSON.stringify(React4);
  const json3 = JSON.stringify(iframeUrl.origin);
  const json4 = JSON.stringify(hasOwnProperty);
  const json5 = JSON.stringify(bridgeProtocol.SHELL_BRIDGE_KEY);
  return (
    "\n  <html>\n  <head>\n      " +
    combined +
    '\n      <style>\n      body {\n          padding: 0;\n          margin: 0;\n          width: 100vw;\n          min-height: 100vh; /* This keeps a small white gap at the bottom of the screen, the options below help prevent this. */\n          min-height: -moz-available; /* See: https://ilxanlar.medium.com/you-shouldnt-rely-on-css-100vh-and-here-s-why-1b4721e74487 for more info */\n          min-height: -webkit-fill-available;\n          min-height: fill-available;\n      }\n      </style>\n      <meta\n      name="viewport"\n      content="width=device-width, height=device-height, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover"\n      />\n  </head>\n  <body>\n      ' +
    combined1 +
    "\n      " +
    str +
    "\n      <script type=\"text/javascript\">\n          window.addEventListener('message', e => {\n            if (e.data != null && e.data.type === " +
    json1 +
    ") {\n              const frame = document.getElementById(" +
    json2 +
    ");\n              if (frame == null || e.source !== frame.contentWindow || e.origin !== " +
    json3 +
    ") return;\n              window.ReactNativeWebView.postMessage(JSON.stringify({\n                type: " +
    json4 +
    ",\n                [" +
    json5 +
    "]: " +
    JSON.stringify(shellBridgeSecret) +
    '\n              }));\n              return;\n            }\n            window.ReactNativeWebView.postMessage(JSON.stringify(e.data));\n          });\n      </script>\n      <iframe id="' +
    React4 +
    '" style="color-scheme: ' +
    colorScheme +
    '" width="100%" height="100%" src="' +
    iframeUrl.href +
    "\" frameborder=\"0\" allow=\"autoplay; encrypted-media; accelerometer; gyroscope; camera 'none'; microphone 'none'; display-capture 'none'\" allowfullscreen sandbox=\"" +
    iframeSandboxAttributes +
    '" referrerPolicy="' +
    referrerPolicy +
    '"' +
    str2 +
    ">\n      </iframe>\n  </body>\n  </html>\n"
  );
}
