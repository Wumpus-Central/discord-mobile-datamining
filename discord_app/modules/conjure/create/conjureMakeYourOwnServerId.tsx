// === Module 12869: conjureMakeYourOwnServerId ===

// Module 12869 (conjureMakeYourOwnServerId)
import ConjureUtils from "ConjureUtils" /* 7902 */;
import GuildStore from "GuildStore" /* 5260 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/create/conjureMakeYourOwnServerId.tsx");

export default function conjureMakeYourOwnServerId(arg0) {
  let guild = null;
  if (null != arg0) {
    guild = GuildStore.getGuild(arg0);
  }
  let id = null;
  if (null != guild) {
    id = null;
    if (obj.canStartConjureProject(guild, "openConjureMakeYourOwn")) {
      id = guild.id;
    }
    obj = ConjureUtils;
  }
  return id;
};