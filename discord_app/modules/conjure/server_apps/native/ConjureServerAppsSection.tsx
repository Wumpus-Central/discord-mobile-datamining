// === Module 20968: ConjureServerAppsSection ===

// Module 20968 (ConjureServerAppsSection)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import ConjureAppSheetIconDefault from "ConjureAppSheetIcon" /* 12242 */;
import GuildSettingsModalIntegrationsAppsDefault from "GuildSettingsModalIntegrationsApps" /* 20966 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_apps/native/ConjureServerAppsSection.tsx");

export default function ConjureServerAppsSection(arg0) {
  let obj = {};
  const merged = Object.assign(arg0);
  const intl = util.intl;
  obj.title = intl.string(_modDef4497.EPSYTs);
  obj.renderIcon = function renderIcon(application) {
    const obj = { application, size: 32, radius: nativeDefault.radii.sm };
    return jsx(ConjureAppSheetIconDefault, { application, size: 32, radius: nativeDefault.radii.sm });
  };
  return jsx(GuildSettingsModalIntegrationsAppsDefault, {});
};