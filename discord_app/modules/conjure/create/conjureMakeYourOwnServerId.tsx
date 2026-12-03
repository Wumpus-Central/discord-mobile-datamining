// discord_app/modules/conjure/create/conjureMakeYourOwnServerId.tsx
import ConjureGuildExperiment from "../experiments/ConjureGuildExperiment.tsx";
import size from "../../../../_runtime/metro/00002__.js";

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
}
