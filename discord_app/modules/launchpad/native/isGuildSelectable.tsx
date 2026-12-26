// === Module 20377: isGuildSelectable ===

// Module 20377 (isGuildSelectable)
import StageInstanceStore from "StageInstanceStore" /* 5254 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5986 */;
import GuildReadStateStore from "GuildReadStateStore" /* 9288 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6265 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/launchpad/native/isGuildSelectable.tsx");

export default function isGuildSelectable(id) {
  closure_0 = id;
  const isMutedResult = UserGuildSettingsStore.isMuted(id);
  let tmp2 = !isMutedResult;
  if (!isMutedResult) {
    let hasUnreadResult = GuildReadStateStore.hasUnread(id);
    if (!hasUnreadResult) {
      const _Object = Object;
      let someResult = Object.keys(StageInstanceStore.getStageInstancesByGuild(id)).length > 0;
      if (!someResult) {
        const allApplicationStreams = ApplicationStreamingStore.getAllApplicationStreams();
        someResult = allApplicationStreams.some((guildId) => guildId.guildId === closure_0);
      }
      hasUnreadResult = someResult;
    }
    tmp2 = hasUnreadResult;
  }
  return tmp2;
};