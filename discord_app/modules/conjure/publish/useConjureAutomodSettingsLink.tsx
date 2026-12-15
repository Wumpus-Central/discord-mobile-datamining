// === Module 19467: useConjureAutomodSettingsLink ===

// Module 19467 (useConjureAutomodSettingsLink)
import _modDef4443 from "module_4443" /* 4443 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5487 */;
import openConjureDestination from "openConjureDestination" /* 10902 */;
import noop from "module_19" /* 19 */;
import GuildStore from "GuildStore" /* 5167 */;
import PermissionStore from "PermissionStore" /* 5239 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5486 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7891 */;

const require = globalThis.__r;

require = fn;
const Permissions = fn(1071).Permissions;
const jsxProd = fn(21);
({ Fragment: closure_8, jsxs: closure_9 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/useConjureAutomodSettingsLink.tsx");

export default function useConjureAutomodSettingsLink(arg0) {
  _require = arg0;
  items = [ConjureProjectStore, ConjurePublishStatusStore, GuildStore, PermissionStore];
  return require("initialize").useStateFromStoresObject(items, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    if (null != project) {
      if ("guild" === project.install_scope) {
        if (null != project.guild_id) {
          const supported_surfaces = project.supported_surfaces;
          let hasItem;
          if (supported_surfaces != null) {
            hasItem = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD);
          }
          let tmp6 = true === hasItem;
          if (!tmp6) {
            const publishStatus = ConjurePublishStatusStore.getPublishStatus(closure_0);
            let surface;
            if (publishStatus != null) {
              surface = publishStatus.surface;
            }
            tmp6 = "automod" === surface;
          }
          const guild = GuildStore.getGuild(project.guild_id);
          let canResult = null != guild;
          if (canResult) {
            canResult = PermissionStore.can(Permissions.MANAGE_GUILD, guild);
          }
          const obj = { automod: tmp6, guildId: null };
          let guild_id = null;
          if (tmp6) {
            guild_id = null;
            if (canResult) {
              guild_id = project.guild_id;
            }
          }
          obj.guildId = guild_id;
          return obj;
        }
      }
    }
    return { automod: false, guildId: null };
  });
};
export function ConjureAutomodSettingsLink(guildId) {
  guildId = guildId.guildId;
  const intl = guildId(1113).intl;
  const tmp3 = _modDef4443;
  const obj = { children: null };
  items = [
    " ",
    intl.format(guildId.update ? tmp3.esEGL5 : tmp3["XrN+Bg"], {
      onOpen() {
        return openConjureDestination.openConjureDestination({ type: "automod", guildId });
      }
    })
  ];
  obj.children = items;
  return closure_9(closure_8, obj);
}