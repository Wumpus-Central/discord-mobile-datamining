// === Module 12243: conjureMakeYourOwnServerId ===

// Module 12243 (conjureMakeYourOwnServerId)
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5573 */;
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