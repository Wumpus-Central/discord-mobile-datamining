// discord_app/modules/conjure/create/conjureCreateForm.tsx
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(conjureEligibleGuilds, guildId) {
  closure_0 = guildId;
  return conjureEligibleGuilds.some((id) => id.id === closure_0);
}
