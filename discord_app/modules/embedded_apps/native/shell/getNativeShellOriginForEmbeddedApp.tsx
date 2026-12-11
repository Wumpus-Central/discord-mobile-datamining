// === Module 14341: getNativeShellOriginForEmbeddedApp ===

// Module 14341 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5436 */;
import nativeShellOrigin2 from "nativeShellOrigin" /* 14342 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/embedded_apps/native/shell/getNativeShellOriginForEmbeddedApp.tsx");

export function getNativeShellOriginForEmbeddedApp(assetURL) {
  const applicationRouterOrigin = getURLForApplication.getApplicationRouterOrigin(assetURL);
  let nativeShellOrigin = null;
  if (null != applicationRouterOrigin) {
    nativeShellOrigin = null;
    if (applicationRouterOrigin.startsWith("https://")) {
      nativeShellOrigin = nativeShellOrigin2.getNativeShellOrigin(applicationRouterOrigin);
      const tmpResult = nativeShellOrigin2;
    }
  }
  return nativeShellOrigin;
}