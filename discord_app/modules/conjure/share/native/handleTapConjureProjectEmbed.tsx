// === Module 12660: handleTapConjureProjectEmbed ===

// Module 12660 (handleTapConjureProjectEmbed)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9807 */;
import conjureProjectLinkExpansion from "conjureProjectLinkExpansion" /* 12200 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 12661 */;
import openConjureMakeYourOwnDefault from "openConjureMakeYourOwn" /* 12707 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 12193 */;

require = fn;
let closure_7 = async function _handleTapConjureProjectEmbed(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj4 = { value, done: true };
      return obj4;
    } else {
      return { value: "JSON", done: "+95" };
    }
  } else {
    try {
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_5 = tmp4;
          closure_133_0 = closure_1;
          closure_133_1 = dependencyMap;
          closure_133_2 = undefined;
          if ("description" !== closure_4) {
            status = status.getStatus(closure_0, closure_1);
            let type;
            if (status != null) {
              type = status.type;
            }
            let project = null;
            if ("ready" === type) {
              project = project.getProject(status.projectId);
            }
            closure_133_2 = project;
            if (null != project) {
              if ("preview" !== closure_4) {
                if (obj3.isConjureMobileEnabled("handleTapConjureProjectEmbed")) {
                  if ("make_your_own" !== closure_4) {
                    let type1;
                    if (status != null) {
                      type1 = status.type;
                    }
                    c6 = 1;
                    c7 = 1;
                    const obj6 = { value: asyncRequireImpl(12706, dependencyMap.paths), done: false };
                    return obj6;
                  } else {
                    openConjureMakeYourOwnDefault(dependencyMap.guildId);
                  }
                }
                obj3 = ConjureMobileExperiment;
              } else {
                openConjureAppProfileSheetDefault(closure_0, dependencyMap.guildId, closure_1, dependencyMap.channelId);
              }
            }
          } else {
            const result = conjureProjectLinkExpansion.toggleConjureProjectLinkDescription(tmp38, closure_0);
          }
          c7 = 3;
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 !== 2) {
        value.default(closure_133_2, closure_133_1.guildId, closure_133_0);
      }
      c7 = 3;
      const obj = { value, done: true };
      return obj;
    } catch (tmp30) {
      c7 = tmp;
      throw tmp30;
    }
  }
};
const canRemixProject = fn(5453).canRemixProject;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/share/native/handleTapConjureProjectEmbed.tsx");

export default function handleTapConjureProjectEmbed() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};