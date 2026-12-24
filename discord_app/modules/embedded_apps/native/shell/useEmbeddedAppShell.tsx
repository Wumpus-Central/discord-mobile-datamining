// discord_app/modules/embedded_apps/native/shell/useEmbeddedAppShell.tsx
import getEmbeddedAppShellUrl from "getEmbeddedAppShellUrl.tsx";
import createShellHtml from "createShellHtml.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
let closure_4 = fn(14745).EMBEDDED_APP_FRAME_ELEMENT_ID;
const size = fn(2);
const result = size.fileFinishedImporting("modules/embedded_apps/native/shell/useEmbeddedAppShell.tsx");

export default function useEmbeddedAppShell(arg0) {
  ({
    embeddedAppUrl: require,
    iframeUrl: dependencyMap,
    colorScheme: _slicedToArray,
    iframeSandboxAttributes: noop,
    iframeCsp: closure_4,
    referrerPolicy: closure_5,
    shimVersion: closure_6,
    shellBridgeSecret: closure_7,
  } = arg0);
  return _slicedToArray(
    noop.useState(() => {
      let tmp2 = null;
      if (null != dependencyMap) {
        const obj = { url: getEmbeddedAppShellUrl.getEmbeddedAppShellUrl(closure_1_0), html: null };
        const obj4 = {
          iframeUrl: tmp,
          colorScheme,
          iframeSandboxAttributes,
          iframeCsp,
          referrerPolicy,
          shimVersion,
          shellBridgeSecret,
        };
        obj.html = createShellHtml.createShellHtml(obj4);
        tmp2 = obj;
      }
      return tmp2;
    }),
    1,
  )[0];
}
export function useSyncIframeColorScheme(dark, callback3) {
  closure_0 = dark;
  closure_1 = callback3;
  items = [dark, callback3];
  const callback = noop.useCallback(() => {
    if (closure_1 != null) {
      const _JSON = JSON;
      const json = JSON.stringify(closure_4);
      const _JSON2 = JSON;
      const _HermesInternal = HermesInternal;
      tmp(
        "document.getElementById(" + json + ")?.style.setProperty('color-scheme', " + JSON.stringify(closure_0) + ");",
      );
    }
  }, items);
  const items1 = [callback];
  const effect = noop.useEffect(callback, items1);
  return callback;
}
