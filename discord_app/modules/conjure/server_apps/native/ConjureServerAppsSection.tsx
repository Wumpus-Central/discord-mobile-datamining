// === Module 20657: ConjureServerAppsSection ===

// Module 20657 (ConjureServerAppsSection)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureAppSheetIconDefault from "ConjureAppSheetIcon" /* 13909 */;
import GuildSettingsModalIntegrationsAppsDefault from "GuildSettingsModalIntegrationsApps" /* 20655 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_apps/native/ConjureServerAppsSection.tsx");

export default function ConjureServerAppsSection(arg0) {
  let obj = {};
  const merged = Object.assign(arg0);
  const intl = util.intl;
  obj.title = intl.string(_modDef4381.EPSYTs);
  obj.renderIcon = function renderIcon(application) {
    const obj = { application, size: 32, radius: nativeDefault.radii.sm };
    return jsx(ConjureAppSheetIconDefault, { application, size: 32, radius: nativeDefault.radii.sm });
  };
  return jsx(GuildSettingsModalIntegrationsAppsDefault, {});
};