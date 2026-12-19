// === Module 14601: getNativeShellOriginForEmbeddedApp ===

// Module 14601 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5484 */;
import nativeShellOrigin2 from "nativeShellOrigin" /* 14602 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/embedded_apps/native/shell/getNativeShellOriginForEmbeddedApp.tsx");

export function getNativeShellOriginForEmbeddedApp(url) {
  const applicationRouterOrigin = getURLForApplication.getApplicationRouterOrigin(url);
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