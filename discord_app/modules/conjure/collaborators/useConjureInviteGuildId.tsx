// discord_app/modules/conjure/collaborators/useConjureInviteGuildId.tsx
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

const require = fn;
const isProjectOwner = fn(5486).isProjectOwner;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/collaborators/useConjureInviteGuildId.tsx");

export default function useConjureInviteGuildId(arg0) {
  _require = arg0;
  items = [ConjureProjectStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(
    items,
    () => {
      const project = ConjureProjectStore.getProject(closure_0);
      let guild_id = null;
      if (null != project) {
        guild_id = null;
        if ("guild" === project.install_scope) {
          guild_id = null;
          if (null != project.guild_id) {
            guild_id = null;
            if (isProjectOwner(project)) {
              guild_id = project.guild_id;
            }
          }
        }
      }
      return guild_id;
    },
    items1,
  );
}
