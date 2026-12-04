// === Module 12191: conjureMakeYourOwnServerId ===

// Module 12191 (conjureMakeYourOwnServerId)
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 7706 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureMakeYourOwnServerId.tsx");

export default function conjureMakeYourOwnServerId(guildId) {
  let tmp = null;
  if (null != guildId) {
    const obj2 = { guildId, location: "openConjureMakeYourOwn" };
    tmp = null;
    if (obj.isConjureGuildEnabled(obj2)) {
      tmp = guildId;
    }
    obj = ConjureGuildExperiment;
  }
  return tmp;
};