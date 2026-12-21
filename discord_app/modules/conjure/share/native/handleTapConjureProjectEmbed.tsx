// discord_app/modules/conjure/share/native/handleTapConjureProjectEmbed.tsx
import asyncRequireImpl from "../../../../../_runtime/02127_asyncRequireImpl.js";
import ConjureMobileExperiment from "../../experiments/ConjureMobileExperiment.tsx";
import conjureProjectLinkExpansion from "conjureProjectLinkExpansion.tsx";
import openConjureMakeYourOwnDefault from "../../create/native/openConjureMakeYourOwn.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjureSharedProjectStore from "../ConjureSharedProjectStore.tsx";

require = fn;
let closure_8 = async function _handleTapConjureProjectEmbed(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_6 = tmp5;
          closure_5 = tmp2;
          closure_133_0 = closure_0;
          closure_133_1 = closure_1;
          closure_133_2 = closure_2;
          closure_133_3 = undefined;
          closure_133_4 = undefined;
          if ("description" !== closure_4) {
            status = status.getStatus(closure_0, tmp55);
            let type;
            if (status != null) {
              type = status.type;
            }
            let project = null;
            if ("ready" === type) {
              project = project.getProject(status.projectId);
            }
            closure_133_3 = project;
            if (null != project) {
              if ("preview" !== closure_4) {
                if (obj5.isConjureMobileEnabled("handleTapConjureProjectEmbed")) {
                  if ("make_your_own" !== closure_4) {
                    let type1;
                    if (status != null) {
                      type1 = status.type;
                    }
                    c7 = 1;
                    c8 = 1;
                    const obj6 = { value: asyncRequireImpl(dependencyMap[10], dependencyMap.paths), done: false };
                    return obj6;
                  } else {
                    openConjureMakeYourOwnDefault(tmp56.guildId);
                  }
                }
                obj5 = ConjureMobileExperiment;
              } else {
                if ("guild" === project.install_scope) {
                  if (null != project.guild_id) {
                    application = application.getApplication(closure_0);
                    closure_133_4 = application;
                    if (null != application) {
                      c7 = 2;
                      c8 = 1;
                      const obj7 = { value: asyncRequireImpl(dependencyMap[5], dependencyMap.paths), done: false };
                      return obj7;
                    }
                  }
                }
                closure_134_1(closure_134_2[7])(
                  closure_133_0,
                  closure_133_2.guildId,
                  closure_133_1,
                  closure_133_2.channelId,
                );
              }
            }
          } else {
            const result = conjureProjectLinkExpansion.toggleConjureProjectLinkDescription(tmp57, closure_0);
          }
          c8 = 3;
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 !== 2) {
          value.default(closure_133_3, closure_133_2.guildId, closure_133_1);
        }
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c8 = 3;
        const obj = { value, done: true };
        return obj;
      } else if (value.openConjureSharedProjectFrame(closure_133_3, closure_133_4, closure_133_2)) {
        c8 = 3;
        return { value: "JSON", done: null };
      }
      c8 = 3;
      const obj8 = { value, done: true };
      return obj8;
    } catch (tmp49) {
      c8 = tmp;
      throw tmp49;
    }
  }
};
const canRemixProject = fn(5453).canRemixProject;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/share/native/handleTapConjureProjectEmbed.tsx");

export default function handleTapConjureProjectEmbed() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
