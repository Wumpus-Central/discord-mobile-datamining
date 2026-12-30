// === Module 16031: useLinkedGameOrganizationDisplayNoun ===

// Module 16031 (useLinkedGameOrganizationDisplayNoun)
import GuildStore from "GuildStore" /* 5262 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12035 */;
import GameOrganizationStore from "GameOrganizationStore" /* 16029 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/useLinkedGameOrganizationDisplayNoun.tsx");

export default function useLinkedGameOrganizationDisplayNoun(arg0) {
  _require = arg0;
  items = [GuildStore, GameOrganizationStore, GameOrganizationApplicationConfigStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(closure_0);
    let applicationId;
    if (guild != null) {
      const linkedGameOrganization = guild.linkedGameOrganization;
      if (linkedGameOrganization != null) {
        applicationId = linkedGameOrganization.applicationId;
      }
    }
    if (applicationId == null) {
      const gameOrganizationByGuildId = GameOrganizationStore.getGameOrganizationByGuildId(closure_0);
      let applicationId1;
      if (gameOrganizationByGuildId != null) {
        applicationId1 = gameOrganizationByGuildId.applicationId;
      }
      applicationId = applicationId1;
    }
    return GameOrganizationApplicationConfigStore.getConfig(applicationId).displayNoun;
  }, items1);
};