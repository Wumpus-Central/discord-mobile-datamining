// === Module 14952: getNativeShellOriginForEmbeddedApp ===

// Module 14952 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5584 */;
import nativeShellOrigin2 from "nativeShellOrigin" /* 14953 */;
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